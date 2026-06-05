import { useState } from 'react'

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState('');

  const [emailErr, setError] = useState(false);
  const [passErr, setPassError] = useState(false);

  function loginForm(e) {
    e.preventDefault();

        // Ye condition function ke andar honi chahiye
        if (emailErr || email === "") {
            alert("Correctly fill this form");
        } 
        else {
             alert("Thanks");
        }

        if (passErr || password === "") {
            alert("Correctly fill this form");
        } 
        else {
            alert("Thanks");
        }
    }

    function emailHandler(e) {
    let element = e.target.value;
        setEmail(element);

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(element)) {
            setError(true);
        } 
        else {
            setError(false);
        }
    }

    function passwordHandler(e) {
        let element = e.target.value;
            setPassword(element);

        let passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

        if (!passwordPattern.test(element)) {
            setPassError(true);
        } 
         else {
            setPassError(false);
        }
    }

    return (
        // <>
            <div className="container mt-5 pb-5 bg-light">
                <h2 className='text-center p-4 ps-1 fw-bold'>Form-Validation</h2>
                
                <div className="card p-4 shadow w-75 mx-auto">

                    <form onSubmit={loginForm} className='m-3'>
                        <label className="form-label fw-semibold mb-2">
                            Email:
                        </label>

                        <input
                            type="text"
                            value={email}
                            placeholder="Enter your Email"
                            onChange={emailHandler}
                            className="form-control shadow-none"
                        />

                        {emailErr && (
                            <span className="text-danger">
                            Enter valid email
                            </span>
                        )}

                        <br />

                        <label className="form-label fw-semibold mt-2">Password:</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={passwordHandler}
                            className="form-control shadow-none"
                        />

                        {passErr && (
                            <span className="text-danger">
                            Password must have 8 chars, letters + numbers
                            </span>
                        )}

                        <br />

                        <button type="submit" className="btn btn-primary mt-4 w-100 fw-semibold">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        // </>
    )
}

export default FormValidation;
