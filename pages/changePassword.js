import React from 'react'
import ChangePassword from "../src/components/changePassword";

function Password(props) {
    return (
        <div className="md:pt-10 pt-5 w-full">
            <ChangePassword {...props} />
        </div>
    )
}

export default Password