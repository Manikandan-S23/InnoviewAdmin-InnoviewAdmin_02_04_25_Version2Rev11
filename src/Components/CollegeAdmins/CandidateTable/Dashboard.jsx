import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Check as CheckIcon, 
  Edit as EditIcon, 
  Bookmark as BookmarkIcon, 
  Save as SaveIcon, 
  Close as CloseIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { 
  Box, 
  Typography, 
  Button, 
  Paper, 
  Grid, 
  ToggleButton, 
  ToggleButtonGroup, 
  IconButton,
  TextField,
  Divider,
  Chip
} from '@mui/material';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Month');
  const [activeSubscriptionTab, setActiveSubscriptionTab] = useState('Jobseekers');
  const [editingPlan, setEditingPlan] = useState(null);
  const [planData, setPlanData] = useState({
    basic: {
      title: 'Basic Plan',
      price: '299',
      features: [
        'Rs. 299 (Inclusive of Tax)',
        '30 mock-interviews (including jobs/internships)',
        'View Interview Results',
        '10% discount on Innovet E-Learning Courses'
      ]
    },
    advanced: {
      title: 'Advanced Plan',
      price: '600',
      features: [
        'Rs. 600 (Inclusive of Tax)',
        '100 mock-interviews (including jobs/internships)',
        'Download/Email Interview Results',
        'Timeline of Interview Scores',
        'Detailed Evaluation (Cognitive Analysis of Expressions, Body Language, Tone & Confidence, Gestures/Postures)',
        '24×7 Support on Career/Job Related Queries',
        '20% discount on Innovet E-Learning Courses'
      ]
    }
  });
  const [editData, setEditData] = useState({});

  // Revenue data for the line chart
  const revenueData = [
    { month: 'Jan', value: 0 },
    { month: 'Feb', value: 100 },
    { month: 'Mar', value: 500 },
    { month: 'Apr', value: 520 },
    { month: 'May', value: 530 },
    { month: 'Jun', value: 540 },
    { month: 'Jul', value: 550 },
    { month: 'Aug', value: 560 },
    { month: 'Sep', value: 570 },
    { month: 'Oct', value: 575 },
    { month: 'Nov', value: 580 },
    { month: 'Dec', value: 585 }
  ];

  // Pie chart data
  const pieData = [
    { name: 'Jobseekers', value: 75, color: '#10B981' },
    { name: 'Recruiters', value: 25, color: '#3B82F6' }
  ];

  const timePeriods = ['Today', 'Date', 'Month', 'Year'];
  const subscriptionTabs = ['Recruiters', 'Jobseekers'];

  const handleEditPlan = (planKey) => {
    setEditingPlan(planKey);
    setEditData({
      title: planData[planKey].title,
      features: [...planData[planKey].features]
    });
  };

  const handleSavePlan = (planKey) => {
    setPlanData(prev => ({
      ...prev,
      [planKey]: {
        ...prev[planKey],
        title: editData.title,
        features: editData.features
      }
    }));
    setEditingPlan(null);
    setEditData({});
  };

  const handleCancelEdit = () => {
    setEditingPlan(null);
    setEditData({});
  };

  const handleFeatureChange = (index, value) => {
    setEditData(prev => ({
      ...prev,
      features: prev.features.map((feature, i) => i === index ? value : feature)
    }));
  };

  const addFeature = () => {
    setEditData(prev => ({
      ...prev,
      features: [...prev.features, 'New feature']
    }));
  };

  const removeFeature = (index) => {
    setEditData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 3 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 4 }}>
        Dashboard
      </Typography>
      
      {/* Top Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Revenue Card */}
        <Grid item xs={12} md={6}>
          <Paper elevation={1} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Typography variant="h6" component="h2" sx={{ color: 'text.secondary' }}>
                Total revenue
              </Typography>
              <ToggleButtonGroup
                value={activeTab}
                exclusive
                onChange={(e, newValue) => newValue && setActiveTab(newValue)}
                size="small"
                sx={{ bgcolor: 'grey.100' }}
              >
                {timePeriods.map((period) => (
                  <ToggleButton key={period} value={period}>
                    {period}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            
            <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 3 }}>
              ₹60,00,000
            </Typography>
            
            <Box sx={{ height: 256 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    fill="#EBF4FF"
                    fillOpacity={0.3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Customers Card */}
        <Grid item xs={12} md={6}>
          <Paper elevation={1} sx={{ p: 3 }}>
            <Typography variant="h6" component="h2" sx={{ color: 'text.secondary', mb: 2 }}>
              Total customers
            </Typography>
            <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 3 }}>
              1000+
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
              <Box sx={{ position: 'relative', width: 192, height: 192 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <Box sx={{ 
                  position: 'absolute', 
                  inset: 0, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <Typography variant="h6" sx={{ fontWeight: 'semibold', color: 'text.secondary' }}>
                    1246
                  </Typography>
                </Box>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
              <Chip 
                label="Jobseekers" 
                sx={{ 
                  bgcolor: 'transparent',
                  '& .MuiChip-avatar': { bgcolor: 'success.main' }
                }}
                avatar={<Box sx={{ width: 12, height: 12, bgcolor: '#10B981', borderRadius: '50%' }} />}
              />
              <Chip 
                label="Recruiters" 
                sx={{ 
                  bgcolor: 'transparent',
                  '& .MuiChip-avatar': { bgcolor: 'primary.main' }
                }}
                avatar={<Box sx={{ width: 12, height: 12, bgcolor: '#3B82F6', borderRadius: '50%' }} />}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Subscription Plans Section */}
      <Paper elevation={1}>
        <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography variant="h5" component="h2" sx={{ fontWeight: 'semibold', color: 'text.primary' }}>
                Subscription plans
              </Typography>
              <ToggleButtonGroup
                value={activeSubscriptionTab}
                exclusive
                onChange={(e, newValue) => newValue && setActiveSubscriptionTab(newValue)}
                size="small"
              >
                {subscriptionTabs.map((tab) => (
                  <ToggleButton key={tab} value={tab}>
                    {tab}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Box>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              sx={{ textTransform: 'none' }}
            >
              Create
            </Button>
          </Box>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 'medium', color: 'text.primary', mb: 3 }}>
            For job seekers
          </Typography>
          
          <Grid container spacing={3}>
            {/* Basic Plan */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, position: 'relative' }}>
                <Box sx={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 1 }}>
                  {editingPlan === 'basic' ? (
                    <>
                      <IconButton onClick={() => handleSavePlan('basic')}>
                        <SaveIcon color="success" fontSize="small" />
                      </IconButton>
                      <IconButton onClick={handleCancelEdit}>
                        <CloseIcon color="error" fontSize="small" />
                      </IconButton>
                    </>
                  ) : (
                    <IconButton onClick={() => handleEditPlan('basic')}>
                      <EditIcon color="action" fontSize="small" />
                    </IconButton>
                  )}
                  <IconButton>
                    <BookmarkIcon color="warning" fontSize="small" />
                  </IconButton>
                </Box>
                
                {editingPlan === 'basic' ? (
                  <TextField
                    value={editData.title}
                    onChange={(e) => setEditData(prev => ({...prev, title: e.target.value}))}
                    variant="standard"
                    sx={{ 
                      fontSize: '1.125rem',
                      fontWeight: 'semibold',
                      mb: 2,
                      '& .MuiInput-root': { fontSize: 'inherit' }
                    }}
                    fullWidth
                  />
                ) : (
                  <Typography variant="h6" component="h4" sx={{ fontWeight: 'semibold', color: 'text.primary', mb: 2 }}>
                    {planData.basic.title}
                  </Typography>
                )}
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {editingPlan === 'basic' ? (
                    <>
                      {editData.features.map((feature, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CheckIcon color="primary" fontSize="small" />
                          <TextField
                            value={feature}
                            onChange={(e) => handleFeatureChange(index, e.target.value)}
                            variant="standard"
                            fullWidth
                            sx={{ '& .MuiInput-root': { fontSize: '0.875rem' } }}
                          />
                          <IconButton
                            onClick={() => removeFeature(index)}
                            size="small"
                            sx={{ color: 'error.main' }}
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      ))}
                      <Button
                        onClick={addFeature}
                        startIcon={<AddIcon />}
                        sx={{ alignSelf: 'flex-start', color: 'primary.main', fontSize: '0.875rem' }}
                      >
                        Add Feature
                      </Button>
                    </>
                  ) : (
                    planData.basic.features.map((feature, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckIcon color="primary" fontSize="small" />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {feature}
                        </Typography>
                      </Box>
                    ))
                  )}
                </Box>
              </Paper>
            </Grid>

            {/* Advanced Plan */}
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, position: 'relative' }}>
                <Box sx={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 1 }}>
                  {editingPlan === 'advanced' ? (
                    <>
                      <IconButton onClick={() => handleSavePlan('advanced')}>
                        <SaveIcon color="success" fontSize="small" />
                      </IconButton>
                      <IconButton onClick={handleCancelEdit}>
                        <CloseIcon color="error" fontSize="small" />
                      </IconButton>
                    </>
                  ) : (
                    <IconButton onClick={() => handleEditPlan('advanced')}>
                      <EditIcon color="action" fontSize="small" />
                    </IconButton>
                  )}
                  <IconButton>
                    <BookmarkIcon color="warning" fontSize="small" />
                  </IconButton>
                </Box>
                
                {editingPlan === 'advanced' ? (
                  <TextField
                    value={editData.title}
                    onChange={(e) => setEditData(prev => ({...prev, title: e.target.value}))}
                    variant="standard"
                    sx={{ 
                      fontSize: '1.125rem',
                      fontWeight: 'semibold',
                      mb: 2,
                      '& .MuiInput-root': { fontSize: 'inherit' }
                    }}
                    fullWidth
                  />
                ) : (
                  <Typography variant="h6" component="h4" sx={{ fontWeight: 'semibold', color: 'text.primary', mb: 2 }}>
                    {planData.advanced.title}
                  </Typography>
                )}
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {editingPlan === 'advanced' ? (
                    <>
                      {editData.features.map((feature, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CheckIcon color="success" fontSize="small" />
                          <TextField
                            value={feature}
                            onChange={(e) => handleFeatureChange(index, e.target.value)}
                            variant="standard"
                            fullWidth
                            sx={{ '& .MuiInput-root': { fontSize: '0.875rem' } }}
                          />
                          <IconButton
                            onClick={() => removeFeature(index)}
                            size="small"
                            sx={{ color: 'error.main' }}
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      ))}
                      <Button
                        onClick={addFeature}
                        startIcon={<AddIcon />}
                        sx={{ alignSelf: 'flex-start', color: 'primary.main', fontSize: '0.875rem' }}
                      >
                        Add Feature
                      </Button>
                    </>
                  ) : (
                    planData.advanced.features.map((feature, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckIcon color="success" fontSize="small" />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {feature}
                        </Typography>
                      </Box>
                    ))
                  )}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default Dashboard;