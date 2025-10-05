import React, { useState } from "react";

const Todo = () => {
  const [activity, setActivity] = useState("");
  const [listData, setListData] = useState([]);

  function addActivity() {
    if (activity.trim()) {
      // trim method  ke use se data(string) ke age and piche ka space hat jata hai(name="   kunal" output )
      // Ensure that activity is not empty or just whitespace
      setListData((listdata) => {
        const updatedList = [...listdata, activity];
        console.log(updatedList, "list");
        return updatedList;
      });
      setActivity(""); // Clear the input field after adding the activity
    }
  }
  const removeActivity = (i) => {
    const updatedListData = listData.filter((Element, id) => {
      return i != id;
    });
    setListData(updatedListData);
  };
  const removeAllActivity = () => {
    setListData([]);
  };

  return (
    <div className="container">
      <div
        className="header"
        style={{
          backgroundColor: "skyblue",
          margin: "40px",
          padding: "10px",
          fontSize: "20px",
        }}
      >
        <h2 className="my-2">Todo list</h2>
        <input
          type="text"
          placeholder="add activity"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        />
        <button onClick={addActivity}>Add</button>
        <div
          className="list"
          style={{
            fontSize: "20px",
            fontFamily: "FrankIn Gothic Medium",
            textAlign: "left",
            backgroundColor: "cadetblue",
            width: "90%",
            padding: "10px",
            marginTop: "20px",
          }}
        >
          <h3>Here is your List:</h3>
          {listData.length > 0 ? (
            listData.map((data, i) => (
              <>
                <div
                  key={i}
                  className="listdata "
                  style={{
                    width: "200px",
                    backgroundColor: "red",
                    display: "flex",
                    justifyContent: "left",
                  }}
                >
                  {data}
                </div>
                <div
                  style={{
                    width: "200px",
                    display: "flex",
                    justifyContent: "right",
                  }}
                >
                  <button
                    className="btn btn-success"
                    onClick={() => removeActivity(i)}
                  >
                    remove
                  </button>
                </div>
              </>
            ))
          ) : (
            <p>No activities addxed yet.</p>
          )}
        </div>
        {listData.length >= 1 ? (
          <button className="btn btn-primary" onClick={removeAllActivity}>
            remove all
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Todo;
