import { Component } from "react";

interface StateType {
  isLoggedIn: boolean;
}

export default class LoginStatus extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }

  toggleLogin = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div
        style={{
          backgroundColor: "#e6f0fa",
          color: "#000080",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          fontSize: "18px",
          fontFamily: "Arial, sans-serif",
          width: "300px",
          margin: "20px auto",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <span style={{ display: "inline-block", marginBottom: "10px" }}>
          {isLoggedIn
            ? "✅ Xin chào, User!"
            : "🔒 Vui lòng đăng nhập để tiếp tục."}
        </span>
        <br />
        <button
          onClick={this.toggleLogin}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
