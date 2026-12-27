import styled from "styled-components";

const Spinner = styled.div`
  margin: 10px;
  width: 40px;
  height: 40px;
  border: 4px solid rgb(5, 88, 136);
  border-left-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

const Loading = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <Spinner></Spinner>
    </div>
  );
};

export default Loading;
