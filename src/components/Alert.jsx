/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'
import errorIcon from '../assets/frown.png'
import warningIcon from '../assets/alert-triangle.png'
import infoIcon from '../assets/alert-circle.png'
import successIcon from '../assets/check-circle.png'

const baseAlertStyle = css`
  display: flex;
  align-items: center;
  gap: 20px;
  width: 650px;
  height: 76px;
  padding: 0 24px;
  margin: 5px;
  border-radius: 10px;
  font-weight: bold;
  font-size: 15px;
  color: #444444;
  box-sizing: border-box;
`

const iconStyle = css`
  width: 24px;
  height: 24px;
`

function Alert(props) {
  if (props.severity === "error") {
    return (
      <div css={[baseAlertStyle, css`background-color: #F9C8C8;`]}>
        <img src={errorIcon} alt="error" css={iconStyle} />
        This is error alert box
      </div>
    )
  } else if (props.severity === "warning") {
    return (
      <div css={[baseAlertStyle, css`background-color: #F9D9C8;`]}>
        <img src={warningIcon} alt="warning" css={iconStyle} />
        This is warning alert box
      </div>
    )
  } else if (props.severity === "info") {
    return (
      <div css={[baseAlertStyle, css`background-color: #F9EBC8;`]}>
        <img src={infoIcon} alt="info" css={iconStyle} />
        This is info alert box
      </div>
    )
  } else if (props.severity === "success") {
    return (
      <div css={[baseAlertStyle, css`background-color: #CEF7CD;`]}>
        <img src={successIcon} alt="success" css={iconStyle} />
        This is success alert box
      </div>
    )
  }
}

export default Alert
