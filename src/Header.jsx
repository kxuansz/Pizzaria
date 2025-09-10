import Logo from './assets/png-removebg-preview.png';

function Header() {
    return (
        <header>
                    <div className="logo">
                        <img src={Logo} alt="Logo da página Receitas para celebrar" />
                    </div>

                    <div className="search">
                        <input type="text" placeholder="Procure receitas" />
                        <button>Search</button>
                    </div>

                    <div className="login">
                        <a href="">Login</a>
                        <a href="">Register</a>
                    </div>
        </header>
    );
}

export default Header;