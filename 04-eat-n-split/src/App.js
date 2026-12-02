import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [dataFriends, setDataFriends] = useState(initialFriends);
  const [addFrined, setAddFriend] = useState(false);

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          // data={data}
          dataFriends={dataFriends}
          setDataFriends={setDataFriends}
        />
        {addFrined && (
          <FormAddFriend
            dataFriends={dataFriends}
            setDataFriends={setDataFriends}
            setAddFriend={setAddFriend}
          />
        )}
        <Button value={addFrined} onClick={() => setAddFriend((prev) => !prev)}>
          {addFrined ? "Close" : "Add frinds"}
        </Button>
      </div>
      <FormSplitBill />
    </div>
  );
}

function FriendsList({ dataFriends }) {
  return (
    <ul>
      {dataFriends.map((friend) => (
        <Friend friend={friend} key={friend.id} />
      ))}
    </ul>
  );
}

function Friend({ friend }) {
  return (
    <li>
      <img src={friend.image} alt={friend.name} />
      <div>
        <div className="name">{friend.name}</div>

        {friend.balance < 0 && (
          <p className="red">
            You own {friend.name} {friend.balance}
          </p>
        )}
        {friend.balance > 0 && (
          <p className="green">
            {friend.name} owns you {friend.balance}
          </p>
        )}
        {friend.balance === 0 && <p>You and {friend.name} are even</p>}
      </div>

      <Button>Select</Button>
    </li>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

function FormAddFriend({ dataFriends, setDataFriends, setAddFriend }) {
  const [name, setNameFriend] = useState("");
  const [img, setFriendImg] = useState("https://i.pravatar.cc/48?u=499476");
  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !img) return;
    const newFriend = {
      id: crypto.randomUUID,
      name,
      img,
      balance: 0,
    };
    setDataFriends([...dataFriends, newFriend]);

    setNameFriend("");
    setFriendImg("");
    setAddFriend(false);
  }

  return (
    <form className="form-add-friend" onSubmit={(e) => handleSubmit(e)}>
      <label>👩🏻‍🤝‍👩🏻 Freind name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setNameFriend(e.target.value)}
      />

      <label>🖼 Image URL</label>
      <input
        type="text"
        value={img}
        onChange={(e) => setFriendImg(e.target.value)}
      />

      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill() {
  return (
    <form className="form-split-bill">
      <h2>Split a bill with X</h2>

      <label>💰 Bill value</label>
      <input type="text" />

      <label>🧍‍♀️ Your ecpense</label>
      <input type="text" />

      <label>👭X's expense</label>
      <input type="text" />

      <label>🤑 Who is paying the bill</label>
      <select>
        <option>YOU</option>
        <option>X</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
