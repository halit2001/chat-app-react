import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { signIn } from '../features/auth/signinSlice';
import { fetchUserServers } from '../features/servers/serverSlice';
import { useNavigate } from 'react-router-dom';
import '../styles/Signup.css';

function SignIn() {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const [errors, setErrors] = useState({
        username: '',
        password: ''
    })
    const [isFormValid, setIsFormValid] = useState(false);
    const dispatch = useDispatch();
    const { loading, error, token } = useSelector((state) => state.signIn);
    const navigate = useNavigate();

    useEffect(() => {
        const noErrors = Object.values(errors).every(err => err === '');
        const allFieldsFilled = Object.values(formData).every(value => value.trim() !== '');
        setIsFormValid(noErrors && allFieldsFilled);
    }, [errors, formData]);

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            dispatch(fetchUserServers(token)).then((action) => {
                const hasServers = action.payload?.servers?.length > 0;
                navigate(hasServers ? '/app' : '/onboarding', { replace: true });
            });
        }
    }, [token, dispatch, navigate]);

    const validateField = (name, value) => {
        let errorMessage = '';
        if (value.trim() !== '') {
            switch (name) {
                case 'username':
                    if (value.length < 3 || value.length > 20) {
                        errorMessage = 'Username must be between 3 and 20 characters';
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
    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            dispatch(signIn(formData));
        } else {
            console.log('Form is invalid, cannot submit');
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
    return (
        <div className="signup-wrapper">
            <div className="signup-container">
                <div className="signup-image"></div>
                <div className="signup-form">
                    <h2>Login Your Account</h2>
                    <p>Do you want to create an account? <a href="/signup">Sign Up</a></p>
                    <div className="form-group">
                        <input type="text" id="username" name="username" placeholder="Username" value={formData.username} onChange={handleChange} />
                        {errors.username && <p className="error-message">{errors.username}</p>}
                    </div>
                    <div className="form-group">
                        <input type="password" id="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} />
                        {errors.password && <p className="error-message">{errors.password}</p>}
                    </div>
                    <button type="submit" disabled={!isFormValid || loading} onClick={handleSubmit}>Login your account</button>
                    {error && <p className="error-message">Error: {error}</p>}
                </div>
            </div>
        </div>
    )
}

export default SignIn
