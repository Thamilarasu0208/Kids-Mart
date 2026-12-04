
import Child from '../models/Child.js';

// Add a new child
export const addChild = async (req, res) => {
    try {
        const { name, dateOfBirth, gender, profileImage } = req.body;

        if (!name || !dateOfBirth || !gender) {
            return res.status(400).json({
                success: false,
                message: 'Name, date of birth and gender are required'
            });
        }

        const birthDate = new Date(dateOfBirth);

        if (isNaN(birthDate.getTime()) || birthDate > new Date()) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid date of birth'
            });
        }

        const child = await Child.create({
            name,
            dateOfBirth: birthDate,
            gender,
            profileImage: profileImage || '',
            parent: req.user._id
        });

        res.status(201).json({
            success: true,
            message: 'Child profile created successfully',
            child
        });

    } catch (error) {
        console.error('Add child error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Unable to create child profile'
        });
    }
};

// Get all children belonging to logged-in parent
export const getChildren = async (req, res) => {
    try {
        const children = await Child.find({
            parent: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: children.length,
            children
        });

    } catch (error) {
        console.error('Get children error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Unable to retrieve child profiles'
        });
    }
};

// Get one child profile
export const getChildById = async (req, res) => {
    try {
        const child = await Child.findOne({
            _id: req.params.id,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child profile not found'
            });
        }

        res.status(200).json({
            success: true,
            child
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to retrieve child profile'
        });
    }
};

// Update child profile
export const updateChild = async (req, res) => {
    try {
        const allowedFields = [
            'name',
            'dateOfBirth',
            'gender',
            'profileImage'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (updates.dateOfBirth) {
            const birthDate = new Date(updates.dateOfBirth);

            if (isNaN(birthDate.getTime()) || birthDate > new Date()) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide a valid date of birth'
                });
            }

            updates.dateOfBirth = birthDate;
        }

        const child = await Child.findOneAndUpdate(
            {
                _id: req.params.id,
                parent: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child profile not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Child profile updated successfully',
            child
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to update child profile'
        });
    }
};

// Delete child profile
export const deleteChild = async (req, res) => {
    try {
        const child = await Child.findOneAndDelete({
            _id: req.params.id,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child profile not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Child profile deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Unable to delete child profile'
        });
    }
};
