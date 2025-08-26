import { Component } from "react";

interface StateType {
  count: number;
}

export default class ClickCounter extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        <h2>Click Counter</h2>
        <p>Số lần click: {this.state.count}</p>
        <button onClick={this.handleClick}>
          Click me
        </button>
      </div>
    );
  }
}
