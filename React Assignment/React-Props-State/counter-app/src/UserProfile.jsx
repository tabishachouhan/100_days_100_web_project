import UserInfo from "./UserInfo";

function UserProfile() {
  const name = "Tabisha";
  const age = 20
  ;

  return (
    <div>
      <h3>User Profile</h3>
      <UserInfo name={name} age={age} />
    </div>
  );
}

export default UserProfile;
