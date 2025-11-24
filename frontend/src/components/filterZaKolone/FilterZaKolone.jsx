// FilterZaKolone.js
import { Input, Space, Button } from "antd";
import { SearchOutlined, CloseCircleOutlined } from "@ant-design/icons";
import Highlighter from "react-highlight-words";
import { useRef, useState } from "react";
import "./filterZaKolone.style.css";

const FilterZaKolone = ({
  placeholder,
  dataIndex,
  options,
  icon,
  allowReset,
}) => {
  const [searchText, setSearchText] = useState("");
  const [filtered, setFiltered] = useState(false);
  const inputRef = useRef(null);

  const filterDropdown = ({ setSelectedKeys, confirm }) => (
    <div className="filter-dropdown">
      {allowReset && filtered && (
        <Button
          type="link"
          icon={<CloseCircleOutlined />}
          className="filter-reset-btn"
          onClick={() => {
            setSelectedKeys([]);
            confirm();
            setSearchText("");
            setFiltered(false);
          }}
        >
          Poništi filter
        </Button>
      )}

      {options ? (
        <div className="filter-options">
          {options.map((v) => {
            const isActive = filtered && v === searchText;
            return (
              <div
                key={v}
                className={`filter-option ${isActive ? "active" : ""}`}
                onClick={() => {
                  setSelectedKeys([v]);
                  confirm();
                  setSearchText(v);
                  setFiltered(true);
                }}
              >
                {v}
              </div>
            );
          })}
        </div>
      ) : (
        <Space>
          <Input
            ref={inputRef}
            placeholder={placeholder}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedKeys(val ? [val] : []);
              setSearchText(val);
              confirm({ closeDropdown: false });
              setFiltered(!!val);
            }}
            onPressEnter={() => confirm()}
            allowClear
            className="filter-input"
          />
        </Space>
      )}
    </div>
  );

  const filterIcon = () => {
    const IconComponent = icon || SearchOutlined;
    return (
      <IconComponent className={`filter-icon ${filtered ? "active" : ""}`} />
    );
  };

  const onFilter = (value, record) =>
    record[dataIndex]
      ?.toString()
      .toLowerCase()
      .includes(value.toString().toLowerCase());

  const render = (text) =>
    !options ? (
      <Highlighter
        highlightStyle={{ backgroundColor: "#bce2ffff" }}
        searchWords={[searchText]}
        autoEscape
        textToHighlight={text ? text.toString() : ""}
      />
    ) : (
      text
    );

  return {
    filterDropdown,
    filterIcon,
    onFilter,
    render,
    filterDropdownProps: {
      onOpenChange: (open) => {
        if (open && !options) setTimeout(() => inputRef.current?.focus());
      },
    },
  };
};

export default FilterZaKolone;
