import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CAlert,
  CFormLabel,
} from "@coreui/react";
import { AuthContext } from "src/context/auth/AuthContext";
import checkAdminAuth from "src/helpers/AdminAuth";
import lady from "../../../assets/images/logo1_transparent.png";
import { CImage } from "@coreui/react";
import IconLock from "src/components/FormIcons/IconLock";
import IconUser from "src/components/FormIcons/IconUser";
import logo from "../../../assets/images/rf-architects-logo.png";

const Login = () => {
  const { LoginAction, state, AuthReset } = useContext(AuthContext);
  const { token, loading, error, errResponse } = state;
  const [validate, setValidate] = useState({
    state: false,
    message: "",
  });

  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);

  const navigate = useNavigate();

  const validator = function () {
    if (!email && !password) {
      setValidate({ state: true, message: "Please fill the credentials" });
      return false;
    } else if (!email) {
      setValidate({ state: true, message: "Email is missing!" });
      return false;
    } else if (!password) {
      setValidate({ state: true, message: "Password is missing" });
      return false;
    } else {
      setValidate({ state: false, message: "" });
      return true;
    }
  };

  const submitHandler = async function (e) {
    e.preventDefault();
    if (!validator()) return;
    let data = {
      email,
      password,
    };
    const res = await LoginAction(data);
    if (!res.status) {
      setValidate({ state: true, message: res.error_msg });
    }
    console.log("On submits");
  };

  useEffect(() => {
    AuthReset();
  }, []);

  useEffect(() => {
    checkAdminAuth(token);
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  useEffect(() => {
    if (error) {
      setValidate({ state: false, message: errResponse });
    }
  }, [error, errResponse]);

  return (
    <>
      <div className="min-vh-100 d-flex flex-row align-items-center auth__wrapper">
        <CImage
          className="rf-rfarchitects-logo"
          align="start"
          rounded
          src={`${logo}`}
          width={250}
          height={60}
        />
        <CContainer className="">
          <CRow className="justify-content-center flex-column align-items-center mx-1">
            <CImage
              className="w-auto shadow-sm"
              align="start"
              rounded
              src={`${lady}`}
              width={170}
              height={140}
              style={{ backgroundColor: 'white', objectFit: 'contain', padding: '4px' }}
            />
            <CCol className="rf-signform p-0">
              <CCardGroup>
                <CCard className="pb-3 pt-4 px-4 bg-primary rf-sigupInner shadow-lg rounded-4 mb-0">
                  <CCardBody className="p-0">
                    <CForm onSubmit={submitHandler}>
                      {validate.state && (
                        <CAlert color="danger">{validate.message}</CAlert>
                      )}
                      {error && <CAlert color="danger">{errResponse}</CAlert>}

                      <CInputGroup className="rf-fields">
                        <CInputGroupText className="rf-fieldicon">
                          <IconUser />
                        </CInputGroupText>
                        <CFormInput
                          id="emailInput"
                          className="rf-input-field"
                          type="email"
                          autoComplete="email"
                          placeholder=""
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <CFormLabel
                          htmlFor="emailInput"
                          className="rf-FormLabel m-0"
                        >
                          Email or username
                        </CFormLabel>
                      </CInputGroup>
                      <CInputGroup className="mb-4 rf-fields">
                        <CInputGroupText className="rf-fieldicon">
                          <IconLock />
                        </CInputGroupText>
                        <CFormInput
                          className="rf-input-field"
                          id="inputpassword"
                          type="password"
                          placeholder=""
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <CFormLabel
                          htmlFor="inputpassword"
                          className="rf-FormLabel m-0"
                        >
                          Password
                        </CFormLabel>
                      </CInputGroup>
                      {/* <CRow>
                        <div class="mb-4 text-center text-white d-flex align-items-center justify-content-center gap-2">
                          <input class="main__form__checkbox" type="checkbox" name="remember" id="remember" value="1" />
                          <label for="remember" class="m-0">
                            <span>Remember me?</span>
                          </label>
                        </div>
                      </CRow> */}
                      <CRow>
                        <CCol xs={12}>
                          <CButton
                            color="primary"
                            className={`w-100 ${loading ? "disabled" : ""}`}
                            type="submit"
                          >
                            Login
                          </CButton>
                        </CCol>
                        {/* <CCol xs={6} className="text-right">
                        <CButton color="link" className="px-0">
                          Forgot password?
                        </CButton>
                      </CCol> */}
                      </CRow>
                    </CForm>
                    <div className="text-white d-flex justify-content-center my-3 align-items-center">
                      Or
                    </div>
                    {/* <div class="auth__social-btns__wrapper mt-0 d-flex justify-content-center gap-3 d-none">
                      <a
                        className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center"
                        href="  auth/google/login"
                        style={{ width: '50px', height: '50px', border: '1px solid #ccc' }}
                      >

                        <svg class="svg-icon" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g>
                            <path d="M6.04053 15.6079L5.17031 18.8565L1.9897 18.9238C1.03916 17.1607 0.5 15.1436 0.5 13C0.5 10.9272 1.0041 8.97255 1.89766 7.2514H1.89834L4.72998 7.77054L5.97041 10.5852C5.71079 11.3421 5.56929 12.1546 5.56929 13C5.56938 13.9176 5.7356 14.7968 6.04053 15.6079Z" fill="#FBBB00"></path>
                            <path d="M25.2817 10.6649C25.4252 11.421 25.5001 12.2019 25.5001 13C25.5001 13.8949 25.406 14.7679 25.2268 15.6099C24.6183 18.4753 23.0283 20.9774 20.8257 22.748L20.825 22.7473L17.2584 22.5653L16.7536 19.4142C18.2151 18.557 19.3573 17.2157 19.959 15.6099H13.2749V10.6649H20.0565H25.2817Z" fill="#518EF8"></path>
                            <path d="M20.8249 22.7473L20.8256 22.748C18.6834 24.4698 15.9623 25.5001 13 25.5001C8.23975 25.5001 4.10103 22.8394 1.98975 18.9238L6.04058 15.6079C7.09619 18.4252 9.81392 20.4307 13 20.4307C14.3695 20.4307 15.6525 20.0605 16.7535 19.4142L20.8249 22.7473Z" fill="#28B446"></path>
                            <path d="M20.9785 3.3778L16.9291 6.69303C15.7896 5.98082 14.4428 5.5694 12.9998 5.5694C9.74155 5.5694 6.973 7.66691 5.97026 10.5852L1.89814 7.25143H1.89746C3.97783 3.24044 8.16875 0.500061 12.9998 0.500061C16.0328 0.500061 18.8137 1.58043 20.9785 3.3778Z" fill="#F14336"></path>
                          </g>
                        </svg> </a>
                      <a className='bg-white rounded-circle d-inline-flex align-items-center justify-content-center' style={{ width: '50px', height: '50px', border: '1px solid #ccc' }} href=" auth/twitter/login">
                        <svg width={'16'} height={'16'} viewBox="0 0 23 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M19.8369 3.3988L21.2582 3.96562L13.164 12.58L11.7518 12.0369L19.8369 3.3988Z" fill="black"></path>
                          <path d="M9.09161 14.9184L10.5433 15.4526L1.80024 24.7628L0.356959 24.253L9.09161 14.9184Z" fill="black"></path>
                          <path class="twitter-x" d="M16.0738 22.9633L2.65305 4.9473L6.48746 4.96651L19.9 22.9633L16.0738 22.9633Z" stroke="black" stroke-width="2.12123"></path>
                        </svg>
                      </a>
                    </div> */}
                  </CCardBody>
                  <div class=" text-center">
                    <a
                      class="text-rfPrimary"
                      href="/register"
                      data-next-page="register"
                    >
                      I don't have an account yet
                    </a>
                  </div>
                </CCard>
                {/* <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <h2>Sign up</h2>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                      tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <Link to="/register">
                      <CButton color="primary" className="mt-3" active tabIndex={-1}>
                        Register Now!
                      </CButton>
                    </Link>
                  </div>
                </CCardBody>
              </CCard> */}
              </CCardGroup>
            </CCol>
          </CRow>
        </CContainer>
        <div className="rf-footerMade w-100 text-center px-1 global-footer__copyright">
          Made with 🐦 by{" "}
          <a href="https://rftechnologies.com">
            <strong>RFTechnologies™</strong>
          </a>{" "}
          © 2025
        </div>
      </div>
    </>
  );
};

export default Login;
