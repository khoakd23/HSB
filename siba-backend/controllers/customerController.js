import Customer from '../models/Customer.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign({ id, role: 'customer' }, process.env.JWT_SECRET || 'your_jwt_secret_key_here', {
        expiresIn: '30d'
    });
};

export const registerCustomer = async (req, res) => {
    try {
        const { name, email, password, phone, address } = req.body;

        const customerExists = await Customer.findOne({ email });
        if (customerExists) {
            return res.status(400).json({ message: 'Email đã được sử dụng' });
        }

        const customer = await Customer.create({
            name,
            email,
            password,
            phone,
            address
        });

        if (customer) {
            res.status(201).json({
                token: generateToken(customer._id),
                customer: {
                    _id: customer._id,
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone,
                    address: customer.address
                }
            });
        } else {
            res.status(400).json({ message: 'Thông tin đăng kí không hợp lệ' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body;

        const customer = await Customer.findOne({ email });

        if (customer && (await customer.matchPassword(password))) {
            res.json({
                token: generateToken(customer._id),
                customer: {
                    _id: customer._id,
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone,
                    address: customer.address
                }
            });
        } else {
            res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getCustomerProfile = async (req, res) => {
    try {
        const customer = await Customer.findById(req.user.id);

        if (customer) {
            res.json({
                _id: customer._id,
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                address: customer.address
            });
        } else {
            res.status(404).json({ message: 'Không tìm thấy khách hàng' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
