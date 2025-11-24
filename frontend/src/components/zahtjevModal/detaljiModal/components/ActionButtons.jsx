import { Button, Tooltip } from "antd";

const ActionButtons = ({
  isEditing,
  onEdit,
  onAccept,
  onReject,
  onSave,
  onDiscard,
  isSaveDisabled,
}) => {
  if (isEditing) {
    return (
      <>
        <Button key="discard" onClick={onDiscard}>
          Odbaci
        </Button>
        <Tooltip
          title={isSaveDisabled ? "Popunite sva polja da biste sačuvali" : ""}
        >
          <Button
            key="save"
            type="primary"
            onClick={onSave}
            disabled={isSaveDisabled}
          >
            Sačuvaj
          </Button>
        </Tooltip>
      </>
    );
  }

  return (
    <>
      <Button className="uredi-btn" key="edit" type="default" onClick={onEdit}>
        Uredi
      </Button>
      <Button key="reject" onClick={onReject}>
        Odbaci
      </Button>
      <Button key="accept" type="primary" onClick={onAccept}>
        Prihvati
      </Button>
    </>
  );
};

export default ActionButtons;
