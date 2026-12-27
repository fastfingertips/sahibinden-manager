export const comparePinStyles = `
.sm-compare-pin-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  margin-left: 6px;
  padding: 4px 8px;
  border: 1px solid #bfdbfe;
  border-radius: 2px;
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.sm-compare-pin-btn:hover {
  background: #dbeafe;
}

.sm-compare-pin-btn.is-pinned {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #ffffff;
}
`;
