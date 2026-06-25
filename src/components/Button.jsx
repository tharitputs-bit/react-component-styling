// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button({ type }) {
    if(type === "Primary"){
        return(
            <div>
            <button
            css={css
                `
                border: none;
                border-radius: 5px;
                margin: 5px;
                color: white;
                padding: 16px;
                width: 170px;
                height: 50px;
                background-color: #074EE8;
                `
            }>
                Large
            </button>
            </div>
        )
    }
    if(type === "Secondary"){
        return(
            <div>
            <button
            css={css
                `
                border: none;
                border-radius: 5px;
                margin: 5px;
                color: white;
                padding: 16px;
                width: 170px;
                height: 50px;
                background-color: #07A4E8;
                `
            }>
                Large
            </button>
            </div>
        )
    }
}

export default Button;
