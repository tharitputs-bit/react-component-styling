// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import alertErrorIcon from '../assets/alert-error.png';
import alertTriangleIcon from '../assets/alert-triangle.png';
import alertCircleIcon from '../assets/alert-circle.png';
import checkCircleIcon from '../assets/check-circle.png';

const baseAlertStyle = css`
    border: none;
    border-radius: 10px;
    width: 650px;
    height: 76px;
    font-weight: bold;
    font-size: 15px;
    color: #444444;
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 0 24px;
    margin: 5px;
    box-sizing: border-box;
`;

const iconStyle = css`
    width: 24px;
    height: 24px;
`;

function Alert({ type }) {
    if(type === "Error"){
        return(
            <div
            css={[baseAlertStyle, css`
                background-color: #F9C8C8;
            `]}
            >
                <img src={alertErrorIcon} alt="error" css={iconStyle} />
                This is error alert box
            </div>
        )
    }
    if(type === "Warning"){
        return(
            <div
            css={[baseAlertStyle, css`
                background-color: #F9D9C8;
            `]}
            >
                <img src={alertTriangleIcon} alt="warning" css={iconStyle} />
                This is warning alert box
            </div>
        )
    }
    if(type === "Info"){
        return(
            <div
            css={[baseAlertStyle, css`
                background-color: #F9EBC8;
            `]}
            >
                <img src={alertCircleIcon} alt="info" css={iconStyle} />
                This is info alert box
            </div>
        )
    }
    if(type === "Success"){
        return(
            <div
            css={[baseAlertStyle, css`
                background-color: #CEF7CD;
            `]}
            >
                <img src={checkCircleIcon} alt="success" css={iconStyle} />
                This is success alert box
            </div>
        )
    }
}

export default Alert;
