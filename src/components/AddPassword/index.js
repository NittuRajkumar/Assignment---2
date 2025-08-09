import './index.css'

const AddPassword = props => {
  const {onAddPassword, onChangewebsite, onChangeUserName, onChangePassword} =
    props

  const onAdd = () => {
    onAddPassword()
  }
  const onChangeweb = () => {
    onChangewebsite()
  }

  const onChangeuser = () => {
    onChangeUserName()
  }

  const onChangepass = () => {
    onChangePassword()
  }

  return (
    <>
      <form onSubmit={onAdd} className="add-newpassword">
        <h1>Add New Password</h1>

        <div className="website-input">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
            alt="website"
          />
          <input
            type="search"
            placeholder="Enter Website"
            onChange={onChangeweb}
          />
        </div>

        <div className="username-input">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png "
            alt="username"
          />
          <input
            type="search"
            placeholder="Enter Username"
            onChange={onChangeuser}
          />
        </div>

        <div className="password-input">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png  "
            alt="password"
          />
          <input
            type="search"
            placeholder="Enter Password"
            onChange={onChangepass}
          />
        </div>

        <button type="button" className="submit-btn" onClick={onFormSubmit}>
          Add
        </button>
      </form>

      <img
        src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
        alt="password manager"
        className="password-manager-img"
      />
    </>
  )
}

export default AddPassword
