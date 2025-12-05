const MOCK_AUTOMATIONS = [
  {
    id: 'send_email',
    name: 'Send Email',
    params: [
      { name: 'to', type: 'email', label: 'Recipient' },
      { name: 'subject', type: 'text', label: 'Subject' },
      { name: 'body', type: 'text', label: 'Body' },
    ],
  },
  {
    id: 'slack_message',
    name: 'Send Slack Message',
    params: [
      { name: 'channel', type: 'text', label: 'Channel' },
      { name: 'message', type: 'text', label: 'Message' },
    ],
  },
  {
    id: 'update_hrms',
    name: 'Update HRMS',
    params: [
      { name: 'employeeId', type: 'text', label: 'Employee ID' },
      { name: 'field', type: 'select', label: 'Field to Update', options: ['Status', 'Department', 'Role'] },
      { name: 'value', type: 'text', label: 'New Value' },
    ],
  },
];

export const fetchAutomations = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_AUTOMATIONS);
    }, 500);
  });
};

export const simulateWorkflow = async (workflow) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const steps = workflow.nodes.map((node) => ({
        nodeId: node.id,
        status: 'success',
        log: `Executed ${node.type} node: ${node.data.label}`,
        timestamp: new Date().toISOString(),
      }));
      
      resolve({
        success: true,
        steps,
      });
    }, 1000);
  });
};
