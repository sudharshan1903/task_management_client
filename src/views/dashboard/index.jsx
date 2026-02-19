import { Card, Col, Row, Spinner } from 'react-bootstrap';
import React, { lazy, Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { faAngleRight, faStickyNote, faTasks, faCheckCircle, faClock } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useNavigate } from 'react-router-dom';
import Chart from 'react-apexcharts';

import { createSelector } from 'reselect';
import { fetchByIdAction } from 'StoreRedux/actions/commonActions';
import { setLoading } from 'StoreRedux/constants/actionTypes';


const DashAnalytics = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const dashboardSelector = createSelector(
    state => state?.dataService?.pages,
    (pages) => {
      const pageData = pages?.dashboard;
      return {
        loading: pageData?.loading?.countsListLoad || false,
        data: pageData?.data?.countsListData || {}
      };
    }
  );

  const dashboardData = useSelector(dashboardSelector);
  const { loading, data } = dashboardData;

  const totalNotes = data?.totalNotes || 0;
  const totalTasks = data?.totalTasks || 0;
  const completedTasks = data?.completedTasks || 0;
  const pendingTasks = data?.pendingTasks || 0;


  useEffect(() => {
    if (!user?.id) return;

    dispatch(setLoading("dashboard", "countsListLoad", true));
    dispatch(fetchByIdAction('application/json', 'dashboard', 'countsListData', 'countsListLoad', user?.id));
  }, [dispatch, user?.id]);

  const StatCard = ({ icon, title, count, link, onClick }) => {
    const isClickable = !!link || !!onClick;
    const CardWrapper = link ? Link : 'div';
    const wrapperProps = link ? { to: link, style: { width: '100%', textDecoration: 'none' } } : { style: { width: '100%' } };

    return (
      <CardWrapper {...wrapperProps}>
        <Card 
          className="widget-flat h-100 w-100"
          style={{
            background: 'linear-gradient(135deg, #608bc1 0%, #4a6fa5 100%)',
            position: 'relative',
            overflow: 'hidden',
            border: 'none',
            cursor: isClickable ? 'pointer' : 'default',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            if (isClickable) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Card.Body style={{ padding: '14px', minHeight: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div style={{ flex: 1 }}>
                <Card.Title style={{ fontSize: '11px', color: 'white', fontWeight: 600, margin: 0, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {title}
                </Card.Title>
                <Card.Text style={{ fontSize: '24px', fontWeight: 700, color: 'white', margin: 0 }}>
                  {count}
                </Card.Text>
              </div>
              <div style={{ textAlign: 'right' }}>
                <FontAwesomeIcon
                  icon={icon}
                  style={{ fontSize: '1.8rem', color: 'rgba(255, 255, 255, 0.8)' }}
                />
              </div>
            </div>
          </Card.Body>
        </Card>
      </CardWrapper>
    );
  };


  const chartOptions = {
    chart: {
      type: 'donut',
      sparkline: { enabled: false },
      toolbar: { show: false }
    },
    labels: ['Completed', 'Pending'],
    colors: ['#10b981', '#f59e0b'],
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true,
            name: {
              fontSize: '13px',
            },
            value: {
              fontSize: '18px',
              fontWeight: 600,
            }
          }
        }
      }
    },
    legend: {
      position: 'bottom',
      fontSize: '12px'
    }
  };

  const chartSeries = [completedTasks, pendingTasks];

  return (
    <React.Fragment>
      <Suspense fallback={<Spinner animation="border" />}>
        <div style={{ padding: '0 10px' }}>
          <h4 style={{ marginBottom: '24px', fontSize: '22px', textAlign: 'left', fontWeight: 600 }}>Dashboard</h4>

          {/* Cards Row - 4 Cards */}
          <Row className="g-2 mb-4">
            {/* Total Notes */}
            <Col lg={3} md={6} xs={12} className="d-flex">
              <StatCard 
                icon={faStickyNote}
                title="Total Notes"
                count={totalNotes}
                link="/notes/view_notes"
              />
            </Col>

            {/* Total Task */}
            <Col lg={3} md={6} xs={12} className="d-flex">
              <StatCard 
                icon={faTasks}
                title="Total Tasks"
                count={totalTasks}
                link="/task/view_task"
              />
            </Col>

            {/* Completed Task */}
            <Col lg={3} md={6} xs={12} className="d-flex">
              <StatCard 
                icon={faCheckCircle}
                title="Completed"
                count={completedTasks}
              />
            </Col>

            {/* Pending Task */}
            <Col lg={3} md={6} xs={12} className="d-flex">
              <StatCard 
                icon={faClock}
                title="Pending"
                count={pendingTasks}
              />
            </Col>
          </Row>

          {/* Chart Section */}
          {!loading && (
            <Row className="g-2">
              <Col lg={8} md={12} xs={12}>
                <Card style={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
                  <Card.Body style={{ padding: '16px' }}>
                    <Card.Title style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>
                      Task Status Overview
                    </Card.Title>
                    {totalTasks > 0 ? (
                      <Chart
                        options={chartOptions}
                        series={chartSeries}
                        type="donut"
                        height={280}
                      />
                    ) : (
                      <div style={{ textAlign: 'center', padding: '30px 20px', color: '#999' }}>
                        <p style={{ fontSize: '13px' }}>No tasks to display</p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>

              {/* Summary Stats */}
              <Col lg={4} md={12} xs={12}>
                <Card style={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
                  <Card.Body style={{ padding: '16px' }}>
                    <Card.Title style={{ fontSize: '15px', fontWeight: 600, marginBottom: '14px' }}>
                      Summary
                    </Card.Title>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f0f0f0' }}>
                        <span style={{ color: '#666' }}>Total Tasks</span>
                        <span style={{ fontWeight: 600, color: '#333' }}>{totalTasks}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f0f0f0' }}>
                        <span style={{ color: '#666' }}>Completed</span>
                        <span style={{ fontWeight: 600, color: '#10b981' }}>{completedTasks}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #f0f0f0' }}>
                        <span style={{ color: '#666' }}>Pending</span>
                        <span style={{ fontWeight: 600, color: '#f59e0b' }}>{pendingTasks}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '6px' }}>
                        <span style={{ color: '#666' }}>Completion Rate</span>
                        <span style={{ fontWeight: 600, color: '#333' }}>
                          {totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%
                        </span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </div>
      </Suspense>
    </React.Fragment>
  );
};

export default DashAnalytics;