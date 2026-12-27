import "./Signup.css";
function Signup(){
  return(
   <div className="signup-page">
    <h1>Create Your Account</h1>
    <br />
    <p>start your wedding journey with wed fund. </p>
    <br />
    <form action="">
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email Address" />
      <input type="password" placeholder="Password" />
      <input type="password" placeholder="Confirm pageassword" />

      <button type="submit">Create Account</button>
      <br />
    </form>

    <p>Already have an account. 
      <a href="/">   Login</a>
    </p>
   </div>
   
  );
}

export default Signup;

