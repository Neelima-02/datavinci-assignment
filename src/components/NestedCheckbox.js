import React, { useState } from "react";

function NestedCheckbox() {
  const [selectAll, setSelectAll] = useState(false);
  const [categories, setCategories] = useState({
    fruits: { apple: false, banana: false, orange: false },
    vegetables: { carrot: false, broccoli: false, potato: false },
  });

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setCategories({
      fruits: { apple: checked, banana: checked, orange: checked },
      vegetables: { carrot: checked, broccoli: checked, potato: checked },
    });
  };

  const handleCategoryChange = (category, item, checked) => {
    const updated = {
      ...categories,
      [category]: { ...categories[category], [item]: checked },
    };
    setCategories(updated);

    // Update selectAll
    const allSelected = Object.values(updated).flatMap(Object.values).every(v => v);
    setSelectAll(allSelected);
  };

  return (
    <div className="checkbox-container">
      <h3>Nested Checkbox</h3>
      <label>
        <input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
        Select All
      </label>

      {Object.keys(categories).map((cat) => (
        <div key={cat} className="category">
          <label>
            <input
              type="checkbox"
              checked={Object.values(categories[cat]).every((v) => v)}
              onChange={(e) => {
                const checked = e.target.checked;
                setCategories({
                  ...categories,
                  [cat]: Object.fromEntries(
                    Object.keys(categories[cat]).map((item) => [item, checked])
                  ),
                });
              }}
            />
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </label>
          <div className="items">
            {Object.keys(categories[cat]).map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={categories[cat][item]}
                  onChange={(e) =>
                    handleCategoryChange(cat, item, e.target.checked)
                  }
                />
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default NestedCheckbox;
