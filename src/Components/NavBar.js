import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import { useContext } from "react";
import { SelectedUseContext } from "../UseContexts/SelectedUseContext";

const buttons = [
  {
    id: 1,
    body: "الكل",
  },
  {
    id: 2,
    body: "المنجز",
  },
  {
    id: 3,
    body: "غير المنجز",
  },
];

export default function NavBar() {
  const [selected, setSelected] = useContext(SelectedUseContext);

  const buttonsList = buttons.map((button) => {
    return (
      <Button
        key={button.id}
        color={selected === button.id ? "primary" : "rgb(130 132 130)"}
        variant={"outlined"}
        onClick={() => {
          setSelected(button.id);
        }}
        style={{
          border: "1px solid #c8c8c8",
          borderRadius: "0 ",
        }}
      >
        {button.body}
      </Button>
    );
  });

  return (
    <ButtonGroup variant="outlined" aria-label="Basic button group">
      {buttonsList}
    </ButtonGroup>
  );
}
