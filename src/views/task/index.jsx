import React, { useEffect, useState, useMemo, useRef } from "react";
import {
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Stack,
    Chip,
    Autocomplete
} from "@mui/material";

import {
    Edit,
    Delete,
    Save,
    Cancel,
    CheckCircle,
    Clear,
    AddTask
} from "@mui/icons-material";

import { addAction, updateAction, deleteAction, fetchByIdAction } from '../../StoreRedux/actions/commonActions';
import { setLoading } from "StoreRedux/constants/actionTypes";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "reselect";


const getSubmittedTask = createSelector(
    state => state?.dataService?.pages,
    (pages) => {
        const pageData = pages?.submittedTask;

        return {
            loading: {
                submittedTaskDetailsLoad: pageData?.loading?.submittedTaskDetailsLoad,
                notesWiselistDetailsLoad: pageData?.loading?.notesWiselistDetailsLoad,
            },
            data: {
                submittedTaskDetailsData: pageData?.data?.submittedTaskDetailsData,
                notesWiselistDetailsData: pageData?.data?.notesWiselistDetailsData,
            }
        };
    }
);


const TaskPanel = () => {

    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [notes, setNotes] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [selectedNote, setSelectedNote] = useState(null);
    const [newTask, setNewTask] = useState("");

    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    const [filterNote, setFilterNote] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [search, setSearch] = useState("");

    const [addError, setAddError] = useState("");
    const [editError, setEditError] = useState("");

    const addInputRef = useRef(null);
    const editInputRef = useRef(null);


    useEffect(() => {
        if (!user?.id) return;

        dispatch(setLoading("submittedTask", "notesWiselistDetailsLoad", true));

        dispatch(fetchByIdAction('application/json', 'submittedTask', 'notesWiselistDetailsData', 'notesWiselistDetailsLoad', user?.id));

        dispatch(setLoading("submittedTask", "submittedTaskDetailsLoad", true));

        dispatch(fetchByIdAction('application/json', 'submittedTask', 'submittedTaskDetailsData', 'submittedTaskDetailsLoad', user?.id));

    }, [dispatch, user?.id]);


    const submittedTaskDetailsStore = useSelector(getSubmittedTask) || {};

    const submittedTaskDetailsData = Array.isArray(
        submittedTaskDetailsStore?.data?.submittedTaskDetailsData
    )
        ? submittedTaskDetailsStore.data.submittedTaskDetailsData
        : [];

    const submittedTaskDetailsLoad = submittedTaskDetailsStore?.loading?.submittedTaskDetailsLoad || false;


    const notesWiselistDetailsData = Array.isArray(
        submittedTaskDetailsStore?.data?.notesWiselistDetailsData
    )
        ? submittedTaskDetailsStore.data.notesWiselistDetailsData
        : [];

    const notesWiselistDetailsLoad = submittedTaskDetailsStore?.loading?.notesWiselistDetailsLoad || false;





    // ================= UNIQUE VALIDATION =================

    const isDuplicateAdd = (title, noteId) => {
        return tasks.some(
            (task) =>
                task.noteId === noteId &&
                task.title.trim().toLowerCase() === title.trim().toLowerCase()
        );
    };

    const isDuplicateEdit = (title, id, noteId) => {
        return tasks.some(
            (task) =>
                task.id !== id &&
                task.noteId === noteId &&
                task.title.trim().toLowerCase() === title.trim().toLowerCase()
        );
    };

    // ================= CREATE =================

    const handleAddTask = async (e) => {
        e.preventDefault();
        const trimmed = newTask.trim();

        if (!trimmed) {
            setAddError("Task title is required");
            addInputRef.current?.focus();
            return;
        }

        if (!selectedNote) {
            setAddError("Please select a note");
            return;
        }

        if (isDuplicateAdd(trimmed, selectedNote.id)) {
            setAddError("Task already exists in this note");
            addInputRef.current?.focus();
            return;
        }

        setAddError("");

        dispatch(setLoading("submittedTask", "submittedTaskDetailsLoad", true));

        dispatch(
            addAction(
                'application/json',
                "submittedTask",
                "submittedTaskDetailsData",
                "submittedTaskDetailsLoad",
                { title: trimmed, noteId: selectedNote.id, userId: user?.id }
            )
        );

        setNewTask("");
    };

    // ================= UPDATE =================

    const handleUpdate = async (id) => {
        const trimmed = editTitle.trim();
        const task = tasks.find((t) => t.id === id);

        if (!trimmed) {
            setEditError("Task title is required");
            editInputRef.current?.focus();
            return;
        }

        if (isDuplicateEdit(trimmed, id, task.noteId)) {
            setEditError("Task already exists in this note");
            editInputRef.current?.focus();
            return;
        }

        setEditError("");

        dispatch(setLoading("submittedTask", "submittedTaskDetailsLoad", true));

        dispatch(
            updateAction(
                'application/json',
                "submittedTask",
                "submittedTaskDetailsData",
                "submittedTaskDetailsLoad",
                "tasks",
                { id, title: trimmed, userId: user?.id }
            )
        );

        setEditId(null);
        setEditTitle("");
    };

    const toggleComplete = async (id) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        dispatch(setLoading("submittedTask", "submittedTaskDetailsLoad", true));

        dispatch(
            updateAction(
                'application/json',
                "submittedTask",
                "submittedTaskDetailsData",
                "submittedTaskDetailsLoad",
                "tasks",
                { id, completed: !task.completed, userId: user?.id }
            )
        );
    };

    const handleDelete = async (id) => {
        dispatch(setLoading("submittedTask", "submittedTaskDetailsLoad", true));

        dispatch(
            deleteAction(
                'application/json',
                "submittedTask",
                "submittedTaskDetailsData",
                "submittedTaskDetailsLoad",
                { id, isActive: false, userId: user?.id }
            )
        );
    };

    // Sync local state with redux store
    useEffect(() => {
        setNotes(notesWiselistDetailsData || []);
    }, [notesWiselistDetailsData]);

    useEffect(() => {
        setTasks(submittedTaskDetailsData || []);
    }, [submittedTaskDetailsData]);

    // ================= FILTER =================

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchNote = filterNote
                ? task.noteId === filterNote.id
                : true;

            const matchStatus =
                filterStatus === "all"
                    ? true
                    : filterStatus === "completed"
                        ? task.completed
                        : !task.completed;

            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase());

            return matchNote && matchStatus && matchSearch;
        });
    }, [tasks, filterNote, filterStatus, search]);

    const getNoteTitle = (noteId) => {
        const note = notes.find((n) => n.id === noteId);
        return note ? note.title : "-";
    };

    // ================= UI =================

    return (
        <Card sx={{ mt: 4, borderRadius: 3, boxShadow: 4 }}>
            <CardContent>

                <Typography variant="h6" gutterBottom>
                    Task Management
                </Typography>

                {/* ADD TASK */}
                <Stack
                    direction="row"
                    spacing={2}
                    component="form"
                    onSubmit={handleAddTask}
                    sx={{ mb: 3 }}
                >
                    <Autocomplete
                        size="small"
                        options={notes}
                        getOptionLabel={(option) => option.title || ""}
                        value={selectedNote}
                        onChange={(e, value) => {
                            setSelectedNote(value);
                            setAddError("");
                        }}
                        sx={{ width: 250 }}
                        ListboxProps={{ style: { maxHeight: 200 } }}
                        renderInput={(params) => (
                            <TextField {...params} label="Select Note" />
                        )}
                    />

                    <TextField
                        inputRef={addInputRef}
                        size="small"
                        label="Task Title"
                        fullWidth
                        value={newTask}
                        error={!!addError}
                        helperText={addError}
                        onChange={(e) => {
                            setNewTask(e.target.value);
                            setAddError("");
                        }}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        startIcon={<AddTask />}
                        disabled={!newTask.trim() || !selectedNote}
                        sx={{
                            height: 40,
                            px: 3,
                            fontWeight: 600,
                            borderRadius: 2,
                            textTransform: "none",
                            boxShadow: 3
                        }}
                    >
                        Add Task
                    </Button>
                </Stack>

                {/* FILTER SECTION */}
                <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
                    <TextField
                        size="small"
                        label="Search Task"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <Autocomplete
                        size="small"
                        options={notes}
                        getOptionLabel={(option) => option.title || ""}
                        value={filterNote}
                        onChange={(e, value) => setFilterNote(value)}
                        sx={{ width: 220 }}
                        renderInput={(params) => (
                            <TextField {...params} label="Filter Note" />
                        )}
                    />

                    <Autocomplete
                        size="small"
                        options={[
                            { label: "All", value: "all" },
                            { label: "Completed", value: "completed" },
                            { label: "Pending", value: "pending" }
                        ]}
                        getOptionLabel={(option) => option.label}
                        value={{
                            label:
                                filterStatus.charAt(0).toUpperCase() +
                                filterStatus.slice(1),
                            value: filterStatus
                        }}
                        onChange={(e, value) =>
                            setFilterStatus(value ? value.value : "all")
                        }
                        sx={{ width: 180 }}
                        renderInput={(params) => (
                            <TextField {...params} label="Status" />
                        )}
                    />

                    <Button
                        variant="outlined"
                        startIcon={<Clear />}
                        onClick={() => {
                            setFilterNote(null);
                            setFilterStatus("all");
                            setSearch("");
                        }}
                    >
                        Clear Filters
                    </Button>
                </Stack>

                {/* TABLE */}
                <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><b>S.No</b></TableCell>
                                <TableCell><b>Note</b></TableCell>
                                <TableCell><b>Task</b></TableCell>
                                <TableCell><b>Status</b></TableCell>
                                <TableCell align="center"><b>Actions</b></TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {filteredTasks.map((task, index) => (
                                <TableRow key={task.id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{getNoteTitle(task.noteId)}</TableCell>
                                    <TableCell>
                                        {editId === task.id ? (
                                            <TextField
                                                inputRef={editInputRef}
                                                size="small"
                                                value={editTitle}
                                                error={!!editError}
                                                helperText={editError}
                                                onChange={(e) => {
                                                    setEditTitle(e.target.value);
                                                    setEditError("");
                                                }}
                                            />
                                        ) : (
                                            <span
                                                style={{
                                                    textDecoration: task.completed
                                                        ? "line-through"
                                                        : "none"
                                                }}
                                            >
                                                {task.title}
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {task.completed ? (
                                            <Chip label="Completed" color="success" size="small" />
                                        ) : (
                                            <Chip label="Pending" color="warning" size="small" />
                                        )}
                                    </TableCell>
                                    <TableCell align="center">
                                        {editId === task.id ? (
                                            <>
                                                <IconButton
                                                    color="success"
                                                    onClick={() => handleUpdate(task.id)}
                                                >
                                                    <Save />
                                                </IconButton>
                                                <IconButton
                                                    color="secondary"
                                                    onClick={() => {
                                                        setEditId(null);
                                                        setEditError("");
                                                    }}
                                                >
                                                    <Cancel />
                                                </IconButton>
                                            </>
                                        ) : (
                                            <>
                                                <IconButton
                                                    color="primary"
                                                    onClick={() => {
                                                        setEditId(task.id);
                                                        setEditTitle(task.title);
                                                        setEditError("");
                                                    }}
                                                >
                                                    <Edit />
                                                </IconButton>
                                                <IconButton
                                                    color="success"
                                                    onClick={() => toggleComplete(task.id)}
                                                >
                                                    <CheckCircle />
                                                </IconButton>
                                                <IconButton
                                                    color="error"
                                                    onClick={() => handleDelete(task.id)}
                                                >
                                                    <Delete />
                                                </IconButton>
                                            </>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}

                            {filteredTasks.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        No Tasks Found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

            </CardContent>
        </Card>
    );
};

export default TaskPanel;