import React from "react";

const Link = ({ route }) => {
  return (
    <li key={route.id}>
      <a href={route.path_url}>{route.name}</a>
    </li>
  );
};

export default Link;
