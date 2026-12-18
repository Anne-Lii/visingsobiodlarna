import { useState } from "react";
import "./SwarmPhone.scss";

const SwarmPhone = () => {

    const [showSwarmPhone, setShowSwarmPhone] = useState(false);

    const phoneNumber = "0723-XX XX XX";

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
                    <p>Thomas Hansen</p>

                    <span className="phone-desktop">
                        {phoneNumber}
                    </span>

                    <a
                        className="phone-mobile"
                        href={`tel:${phoneNumber.replace(/[\s-]/g, "")}`}
                    >
                        {phoneNumber}
                    </a>
                </div>
            )}

        </div>
    );
};

export default SwarmPhone;