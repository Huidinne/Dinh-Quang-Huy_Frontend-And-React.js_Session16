import { Component } from "react";

type StateType = {};

export default class SubjectList extends Component<{}, StateType> {
  subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

  render() {
    return (
      <div>
        <h1
          style={{
            color: "Black",
            padding: "20px",
            textAlign: "center",
            fontSize: "24px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "10px",
              borderRadius: "5px",
              backgroundColor: "#e6f0fa",
            }}
          >
            Danh sách môn học
          </span>
        </h1>
        <div
          style={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            alignItems: "center",
          }}
        >
          {this.subjects.map((subject, index) => (
            <button
              key={index}
              style={{
                backgroundColor: "#e6f0fa",
                color: "#007bff",
                border: "none",
                padding: "15px 30px",
                borderRadius: "10px",
                fontSize: "18px",
                width: "300px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>
    );
  }
}
