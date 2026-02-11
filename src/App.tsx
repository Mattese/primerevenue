import "./App.css";
import Alert from "./components/Alert";
import CheckIcon from "./assets/Check.svg";
import EyeIcon from "./assets/eye.svg";

function App() {
  return (
    <>
      <div className="mb-6">
        <Alert
          icon={CheckIcon}
          heading="Alert heading"
          message="Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content."
          onClose={() => console.log("Alert closed")}
          actions={[
            {
              label: "View more",
              onClick: () => alert("Action button clicked!"),
              icon: EyeIcon,
            },
          ]}
        />
      </div>
    </>
  );
}

export default App;
