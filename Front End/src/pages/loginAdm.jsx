import Logo from "../assets/images/logo.png";

function LoginAdm() {
  return (
    <>
      <div id="head">
        <section>
          <img src={Logo} alt="logo" id="logo" height="30px" />
        </section>
      </div>

      <div id="login-adm">
        <form action="" className="form-login-adm">
          <h1>Login</h1>
          <label htmlFor="">
            Nome de usuário <br />
            <input type="text" name="name" id="name" required />
          </label>

          <label htmlFor="">
            Senha <br />
            <input type="password" name="password" id="password" />
          </label>

          <button type="submit" className="btn-entrar">
            Entrar
          </button>
        </form>
      </div>
    </>
  );
}

export default LoginAdm;
