import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { signUp, clearErrors, clearRegistered } from '../features/auth/signupSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/Signup.css';

function SignUp() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState({
        username: '',
        email: '',
        password: ''
    })
    const [isFormValid, setIsFormValid] = useState(false);
    const dispatch = useDispatch();
    const { loading, error, isRegistered } = useSelector((state) => state.signUp);
    const navigate = useNavigate();

    useEffect(() => {
        const noErrors = Object.values(errors).every(error => error === '');
        const allFieldsFilled = Object.values(formData).every(value => value.trim() !== '');
        setIsFormValid(noErrors && allFieldsFilled);
    }, [errors, formData]);

    useEffect(() => {
        if (isRegistered) {
            dispatch(clearErrors());
            dispatch(clearRegistered());
            navigate('/login');
        }
    }, [isRegistered, navigate, dispatch]);

    const validateField = (name, value) => {
        let errorMessage = '';
        if (value.trim() !== '') {
            switch (name) {
                case 'username':
                    if (value.length < 3 || value.length > 20) {
                        errorMessage = 'Username must be between 3 and 20 characters';
                    }
                    break;
                case 'email':
                    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value)) {
                        errorMessage = 'Invalid email address';
                    }
                    break;
                case 'password':
                    if (value.length < 8) {
                        errorMessage = 'Password must be at least 8 characters';
                    }
                    break;
                default:
                    break;
            }
        }
        return errorMessage;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            dispatch(signUp(formData));
        } else {
            console.log('Form is invalid, cannot submit');
        }
    }

    return (
        <div className="signup-wrapper">
            <div className="signup-container">
                <div className="signup-image"></div>
                <div className="signup-form">
                    <h2>Create an account</h2>
                    <p>Already have an account? <a href="/login">Log in</a></p>
                    <div className="form-group">
                        <input type="text" id='username' name='username' placeholder='Username' value={formData.username} onChange={handleChange} autoComplete='off' />
                        {errors.username && <p className="error-message">{errors.username}</p>}
                    </div>
                    <div className="form-group">
                        <input type="email" id="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} autoComplete="nope" />
                        {errors.email && <p className="error-message">{errors.email}</p>}
                    </div>
                    <div className="form-group">
                        <input type="password" id="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} autoComplete='off' />
                        {errors.password && <p className="error-message">{errors.password}</p>}
                    </div>
                    <button type="submit" disabled={!isFormValid || loading} onClick={handleSubmit}>Create account</button>
                    {error && <p className="error-message">Error: {error.message}</p>}
                </div>
            </div>
        </div>
    );

}

export default SignUp

