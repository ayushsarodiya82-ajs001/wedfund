import '../App.css'

function Login() {
  return (
    <div className="login-page">

      {/* Header */}
      <header className="site-header">
        <h1>Wed Fund</h1>
        <p>Share • Contribute • Celebrate</p>
      </header>

      {/* Main Content */}
      <main className="login-content">

        {/* Left Section */}
        <section className="login-left">
          <h2>Celebrate Together.</h2>
          <p>
            A beautiful way to share your
            wedding wishes and gifts.
          </p>
        </section>

        {/* Right Section */}
        <section className="login-right">
          <div className="login-card">

            <h2>Welcome Back</h2>
            <p>Login to your account</p>

            <form>
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
              />

              <button type="submit">Login</button>
            </form>

            <p>Don't have an account? Register</p>

          </div>
        </section>

      </main>

    </div>
  )
}

export default Login;