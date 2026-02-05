let complaints = [];
let nextId = 1;

// GET all complaints
export const getAllComplaints = (req, res) => {
    res.json(complaints);
};

// POST create new complaint
export const createComplaint = (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
    }

    const newComplaint = {
        id: nextId++,
        title,
        description,
        status: 'open'
    };

    complaints.push(newComplaint);
    res.status(201).json(newComplaint);
};

// PUT resolve complaint by ID
export const resolveComplaint = (req, res) => {
    const { id } = req.params;
    const complaint = complaints.find(c => c.id === parseInt(id));

    if (!complaint) {
        return res.status(404).json({ error: 'Complaint not found' });
    }

    complaint.status = 'resolved';
    res.json(complaint);
};

// DELETE complaint by ID
export const deleteComplaint = (req, res) => {
    const { id } = req.params;
    const index = complaints.findIndex(c => c.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({ error: 'Complaint not found' });
    }

    complaints.splice(index, 1);
    res.json({ message: 'Complaint deleted successfully' });
};
