/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

const baseButtonStyle = css`
  padding: 18px 90px;
  color: white;
  font-size: 24px;
  border: none;
  border-radius: 6px;
  margin: 5px;
  cursor: pointer;
`

function Button(props) {
  if (props.variant === "primary") {
    return (
      <button css={[baseButtonStyle, css`background-color: #074EE8;`]}>
        {props.children}
      </button>
    )
  } else if (props.variant === "secondary") {
    return (
      <button css={[baseButtonStyle, css`background-color: #07A4E8;`]}>
        {props.children}
      </button>
    )
  }
}

export default Button
