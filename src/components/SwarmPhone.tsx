import { useState } from "react";
import "./SwarmPhone.scss";

const SwarmPhone = () => {

    const [showSwarmPhone, setShowSwarmPhone] = useState(false);

    const phoneNumber1 = "0723 27 27 77";
    const phoneNumber2 = "0723 xx xx xx";

    return (
        <div className="swarm-phone">

            <h2>Svärmtelefon!</h2>

            <button
                type="button"
                className="swarm-button"
                onClick={() => setShowSwarmPhone(!showSwarmPhone)}
                aria-expanded={showSwarmPhone}
            >
                {showSwarmPhone ? "Dölj kontaktuppgifter" : "Klicka här!"}
            </button>

            {showSwarmPhone && (
    <div className="phone_swarm">

        <div className="swarm-contact">
            <p>Thomas Hansen</p>

            <span className="phone-desktop">
                {phoneNumber1}
            </span>

            <a
                className="phone-mobile"
                href={`tel:${phoneNumber1.replace(/[\s-]/g, "")}`}
            >
                {phoneNumber1}
            </a>
        </div>

        <div className="swarm-contact">
            <p>Kelle Norberg</p>

            <span className="phone-desktop">
                {phoneNumber2}
            </span>

            <a
                className="phone-mobile"
                href={`tel:${phoneNumber2.replace(/[\s-]/g, "")}`}
            >
                {phoneNumber2}
            </a>
        </div>

    </div>
)}

        </div>
    );
};

export default SwarmPhone;