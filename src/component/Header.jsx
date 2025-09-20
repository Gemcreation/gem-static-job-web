
import removeIcon from "../assets/images/icon-remove.svg";

const Header = () => {

    return(
        <header>
            <section className="flex">
                <div className="flex">
                    <p className="filters">
                        <span>Frontend</span>
                        <button>
                            <img src={removeIcon} alt='remove' />
                        </button>
                    </p>
                    <p className="filters">
                        <span>Frontend</span>
                        <button>
                            <img src={removeIcon} alt='remove' />
                        </button>
                    </p>
                    <p className="filters">
                        <span>Frontend</span>
                        <button>
                            <img src={removeIcon} alt='remove' />
                        </button>
                    </p>
                </div>

                <button className="clear">Clear</button>
            </section>
      </header>
    )
}

export default Header;