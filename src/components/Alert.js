import React from 'react'

function Alert(props) {
    const {alert}=props
    function capetalize(word){
        if(word==="danger"){
            word="error"
        }
        const lower=word.toLowerCase()
        return lower.charAt(0).toUpperCase()+lower.slice(1)
    }
    return (
    
        <div className='mx-0' style={{ height: '60px' }}>
            {alert &&
                <div className={`alert alert-${alert.type}`} role="alert">
                    <strong>{capetalize(alert.type)}</strong> : {alert.msg}
                </div>
            }
        </div>
        
    )
}

export default Alert
