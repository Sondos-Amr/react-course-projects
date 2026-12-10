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
  const [selected, setSelected] = useState(null);

  function handleSelection(friend) {
    setSelected((cur) => (cur?.id === friend.id ? null : friend));
  }
  function handleSplitBill(value) {
    setDataFriends((friends) =>
      friends.map((friend) =>
        friend.id === selected.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
    setSelected(null);
  }
  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          // data={data}
          dataFriends={dataFriends}
          setDataFriends={setDataFriends}
          onSelection={handleSelection}
          selected={selected}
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
      {selected && (
        <FormSplitBill selected={selected} onSplitBill={handleSplitBill} />
      )}
    </div>
  );
}

function FriendsList({ dataFriends, onSelection, selected }) {
  return (
    <ul>
      {dataFriends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelection={onSelection}
          selected={selected}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selected }) {
  const isSelected = selected?.id === friend.id;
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

      <Button onClick={() => onSelection(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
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
  const [img, setFriendImg] = useState("");
  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !img) return;
    const newFriend = {
      id: crypto.randomUUID(),
      name,
      image: img,
      balance: 0,
    };
    setDataFriends([...dataFriends, newFriend]);

    setNameFriend("");
    setFriendImg("https://i.pravatar.cc/48?u=499476");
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

function FormSplitBill({ selected, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {selected.name}</h2>

      <label>💰 Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>🧍‍♀️ Your expense</label>
      <input
        type="text"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value),
          )
        }
      />

      <label>👭{selected.name}'s expense</label>
      <input type="text" disabled value={paidByFriend} />

      <label>🤑 Who is paying the bill</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">YOU</option>
        <option value="friend">{selected.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
