import React, { useEffect, useRef, useState } from 'react';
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
    Pagination,
    Stack
} from '@mui/material';

import { Edit, Delete, Save, Cancel } from '@mui/icons-material';
import { createSelector } from '@reduxjs/toolkit';
import { addAction, updateAction, deleteAction, fetchByIdAction } from '../../StoreRedux/actions/commonActions';
import { setLoading } from 'StoreRedux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';

const getSubmittedNotes = createSelector(
    state => state?.dataService?.pages,
    (pages) => {
        const pageData = pages?.submittedNotes;

        return {
            loading: {
                submittedNotesDetailsLoad: pageData?.loading?.submittedNotesDetailsLoad,
            },
            data: {
                submittedNotesDetailsData: pageData?.data?.submittedNotesDetailsData,
            }
        };
    }
);

const NotesPanel = () => {

    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [newTitle, setNewTitle] = useState('');
    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const [addError, setAddError] = useState('');
    const [editError, setEditError] = useState('');

    const addInputRef = useRef(null);
    const editInputRef = useRef(null);

    const itemsPerPage = 4;

    // Fetch Notes
    useEffect(() => {
        if (!user?.id) return;

        dispatch(setLoading("submittedNotes", "submittedNotesDetailsLoad", true));

        dispatch(
            fetchByIdAction(
                'application/json',
                'submittedNotes',
                'submittedNotesDetailsData',
                'submittedNotesDetailsLoad',
                user.id
            )
        );
    }, [dispatch, user?.id]);

    const submittedNotesDetailsStore = useSelector(getSubmittedNotes) || {};

    const submittedNotesDetailsData = Array.isArray(
        submittedNotesDetailsStore?.data?.submittedNotesDetailsData
    )
        ? submittedNotesDetailsStore.data.submittedNotesDetailsData
        : [];

    const submittedNotesDetailsLoading = submittedNotesDetailsStore?.loading?.submittedNotesDetailsLoad || false;


    const isDuplicateAdd = (title) => {
        return submittedNotesDetailsData.some(
            note =>
                note.title.trim().toLowerCase() === title.trim().toLowerCase()
        );
    };

    const isDuplicateEdit = (title, id) => {
        return submittedNotesDetailsData.some(
            note =>
                note.id !== id &&
                note.title.trim().toLowerCase() === title.trim().toLowerCase()
        );
    };

    const handleCreate = (e) => {
        e.preventDefault();

        const trimmed = newTitle.trim();

        if (!trimmed) {
            setAddError('Title is required');
            addInputRef.current?.focus();
            return;
        }

        if (isDuplicateAdd(trimmed)) {
            setAddError('Note title already exists');
            addInputRef.current?.focus();
            return;
        }

        setAddError('');

        dispatch(setLoading("submittedNotes", "submittedNotesDetailsLoad", true));

        dispatch(
            addAction(
                'application/json',
                "submittedNotes",
                "submittedNotesDetailsData",
                "submittedNotesDetailsLoad",
                { title: trimmed, id: user?.id }
            )
        );

        setNewTitle('');
        setCurrentPage(1);
    };

    const handleUpdate = (id) => {
        const trimmed = editTitle.trim();

        if (!trimmed) {
            setEditError('Title is required');
            editInputRef.current?.focus();
            return;
        }

        if (isDuplicateEdit(trimmed, id)) {
            setEditError('Note title already exists');
            editInputRef.current?.focus();
            return;
        }

        setEditError('');

        dispatch(setLoading("submittedNotes", "submittedNotesDetailsLoad", true));
        dispatch(
            updateAction(
                'application/json',
                "submittedNotes",
                "submittedNotesDetailsData",
                "submittedNotesDetailsLoad",
                "notes",
                { id, title: trimmed, userId: user?.id }
            )
        );
        setEditId(null);
        setEditTitle('');
    };

    const handleDelete = (id) => {
        dispatch(setLoading("submittedNotes", "submittedNotesDetailsLoad", true));

        dispatch(
            deleteAction(
                'application/json',
                "submittedNotes",
                "submittedNotesDetailsData",
                "submittedNotesDetailsLoad",
                { id, isActive: false, userId: user?.id }
            )
        );
    };


    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;

    const currentNotes = submittedNotesDetailsData.slice(indexOfFirst, indexOfLast);

    const totalPages = Math.ceil(
        submittedNotesDetailsData.length / itemsPerPage
    );

    useEffect(() => {
        const total = Math.ceil(
            submittedNotesDetailsData.length / itemsPerPage
        );
        if (currentPage > total && total > 0) {
            setCurrentPage(total);
        }
    }, [submittedNotesDetailsData]);

    return (
        <Card sx={{ mt: 4, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>

                <Typography variant="h6" gutterBottom>
                    Notes Management
                </Typography>

                {/* Add Note */}
                <Stack
                    component="form"
                    direction="row"
                    spacing={2}
                    onSubmit={handleCreate}
                    sx={{ mb: 2 }}
                >
                    <TextField
                        inputRef={addInputRef}
                        fullWidth
                        size="small"
                        label="Enter note title"
                        value={newTitle}
                        error={!!addError}
                        helperText={addError}
                        onChange={(e) => {
                            setNewTitle(e.target.value);
                            setAddError('');
                        }}
                    />

                    <Button
                        variant="contained"
                        type="submit"
                        disabled={!newTitle.trim()}
                    >
                        Add
                    </Button>
                </Stack>

                {submittedNotesDetailsLoading ? (
                    <Typography>Loading...</Typography>
                ) : (
                    <>
                        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell><b>S.No</b></TableCell>
                                        <TableCell><b>Title</b></TableCell>
                                        <TableCell align="center"><b>Actions</b></TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>

                                    {currentNotes.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={3} align="center">
                                                No Notes Found
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {currentNotes.map((note, index) => (
                                        <TableRow key={note.id}>

                                            <TableCell>
                                                {indexOfFirst + index + 1}
                                            </TableCell>

                                            <TableCell>
                                                {editId === note.id ? (
                                                    <TextField
                                                        inputRef={editInputRef}
                                                        size="small"
                                                        value={editTitle}
                                                        error={!!editError}
                                                        helperText={editError}
                                                        onChange={(e) => {
                                                            setEditTitle(e.target.value);
                                                            setEditError('');
                                                        }}
                                                    />
                                                ) : (
                                                    note.title
                                                )}
                                            </TableCell>

                                            <TableCell align="center">
                                                {editId === note.id ? (
                                                    <>
                                                        <IconButton
                                                            color="success"
                                                            onClick={() => handleUpdate(note.id)}
                                                        >
                                                            <Save />
                                                        </IconButton>

                                                        <IconButton
                                                            color="secondary"
                                                            onClick={() => {
                                                                setEditId(null);
                                                                setEditTitle('');
                                                                setEditError('');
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
                                                                setEditId(note.id);
                                                                setEditTitle(note.title);
                                                                setEditError('');
                                                            }}
                                                        >
                                                            <Edit />
                                                        </IconButton>

                                                        <IconButton
                                                            color="error"
                                                            onClick={() => handleDelete(note.id)}
                                                        >
                                                            <Delete />
                                                        </IconButton>
                                                    </>
                                                )}
                                            </TableCell>

                                        </TableRow>
                                    ))}

                                </TableBody>
                            </Table>
                        </TableContainer>

                        {totalPages > 1 && (
                            <Stack alignItems="flex-end" sx={{ mt: 2 }}>
                                <Pagination
                                    count={totalPages}
                                    page={currentPage}
                                    onChange={(e, value) => setCurrentPage(value)}
                                    color="primary"
                                />
                            </Stack>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
};

export default NotesPanel;