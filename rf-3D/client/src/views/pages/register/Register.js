import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  CAlert,
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CFormLabel,
  CImage,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import lady from '../../../assets/images/gangsta.svg'
import IconUser from 'src/components/FormIcons/IconUser'
import IconLock from 'src/components/FormIcons/IconLock'
import IconEmail from 'src/components/FormIcons/IconEmail'
import decor from '../../../assets/images/decor.svg'
import welcome from '../../../assets/images/Welcome.png'

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { id, value } = event.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setMessage({ type: 'danger', text: 'Passwords do not match.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await axios.post('/api/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        role: 'member'
      });

      setMessage({ type: 'success', text: 'Account created successfully. You can log in now.' });
      setTimeout(() => navigate('/user/login'), 800);
    } catch (error) {
      setMessage({
        type: 'danger',
        text: error.response?.data?.error_msg || 'Unable to create account right now.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center auth__wrapper">
      <CContainer>
        <CRow className="justify-content-center">
          <CImage align="start" rounded src={(`${lady}`)} width={170} height={140} />
          <CCol className='rf-signform p-0'>
            <CCard className="pb-3 pt-4 px-4 bg-primary rf-sigupInner shadow-lg rounded-4 mb-0">
              <CCardBody className="p-0">
                <CForm onSubmit={handleSubmit}>
                  {message.text && <CAlert color={message.type}>{message.text}</CAlert>}
                  <h1 className='fs-1 font-weight-bold text-white d-flex align-items-center justify-content-center'>
                    <CImage align="start" rounded src={(`${welcome}`)} width={250} height={46} />
                  </h1>
                  <CImage className='my-3 d-flex align-items-center float-none w-100' align="start" rounded src={(`${decor}`)} width={75} height={12} />
                  <CInputGroup className="rf-fields mt-4">
                    <CInputGroupText className='rf-fieldicon'>
                      <IconUser />
                    </CInputGroupText>
                    <CFormInput id='name' className='rf-input-field' placeholder="" autoComplete="username" value={form.name} onChange={handleChange} />
                    <CFormLabel htmlFor="name" className='rf-FormLabel m-0'>
                      Full Name
                    </CFormLabel>
                  </CInputGroup>
                  <CInputGroup className="rf-fields">
                    <CInputGroupText className='rf-fieldicon'><IconEmail /></CInputGroupText>
                    <CFormInput id='email' className='rf-input-field' placeholder="" autoComplete="email" value={form.email} onChange={handleChange} />
                    <CFormLabel htmlFor="email" className='rf-FormLabel m-0'>
                      Email
                    </CFormLabel>
                  </CInputGroup>
                  <CInputGroup className="rf-fields">
                    <CInputGroupText className='rf-fieldicon'>
                      <IconLock />
                    </CInputGroupText>
                    <CFormInput
                      className='rf-input-field'
                      type="password"
                      placeholder=""
                      autoComplete="new-password"
                      id='password'
                      value={form.password}
                      onChange={handleChange}
                    />
                    <CFormLabel htmlFor="password" className='rf-FormLabel m-0'>
                      Password
                    </CFormLabel>
                  </CInputGroup>
                  <CInputGroup className="mb-4">
                    <CInputGroupText className='rf-fieldicon'>
                      <IconLock />
                    </CInputGroupText>
                    <CFormInput
                      className='rf-input-field'
                      type="password"
                      placeholder=""
                      autoComplete="new-password"
                      id='confirmPassword'
                      value={form.confirmPassword}
                      onChange={handleChange}
                    />
                    <CFormLabel htmlFor="confirmPassword" className='rf-FormLabel m-0'>
                      Confirm Password
                    </CFormLabel>
                  </CInputGroup>
                  <div className="d-grid">
                    <CButton color="primary" className='font-weight-medium fs-6' type="submit" disabled={loading}>
                      {loading ? 'Creating Account...' : 'Create Account'}
                    </CButton>
                    <p className='d-flex align-items-center justify-content-center gap-1 mt-1 fs-6 text-white'>
                      By registering you accept

                      <a className='text-rfPrimary' href="/term-of-service">Terms of Service
                      </a> </p>
                  </div>
                </CForm>
              </CCardBody>
            </CCard>
            <div className='d-flex align-items-center justify-content-center mt-1'>
              <p className="d-flex align-items-center justify-content-center gap-1 fs-6 text-black text-opacity-50">Already registered? <a className='text-rfPrimary' href="/login">Log in here</a></p>
            </div>
          </CCol>
        </CRow>

      </CContainer>
      <div className='rf-footerMade w-100 text-center px-1 global-footer__copyright'>
         Made with 🐦 by <a href="https://rftechnologies.com"><strong>RFTechnologies™</strong></a> © 2025
      </div>
    </div>
  )
}

export default Register
