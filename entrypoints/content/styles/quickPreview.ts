export const quickPreviewStyles = `
.sm-quick-preview-btn {
  position: absolute;
  right: 6px;
  bottom: 5px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border: 1px solid #d0dbe5;
  border-radius: 2px;
  background: #f5f8fb;
  color: #2c5b91;
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  opacity: 0.72;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

tr.searchResultsItem:hover .sm-quick-preview-btn,
.sm-quick-preview-btn:hover {
  opacity: 1;
  background: #e6eff8;
}

.sm-quick-preview-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99998;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.sm-quick-preview-card {
  width: 100%;
  max-width: 520px;
  max-height: 82vh;
  overflow-y: auto;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 3px;
  padding: 14px 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
  color: #222222;
  font-size: 12px;
  box-sizing: border-box;
}

.sm-quick-preview-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  margin-bottom: 10px;
  border-bottom: 1px solid #eeeeee;
}

.sm-quick-preview-title {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.sm-quick-preview-price {
  font-size: 14px;
  font-weight: 700;
  color: #417abb;
  white-space: nowrap;
}

.sm-quick-preview-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
  margin-bottom: 10px;
  padding: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 2px;
  font-size: 11.5px;
}

.sm-quick-preview-desc {
  color: #475569;
  line-height: 1.45;
  white-space: pre-line;
  margin-bottom: 12px;
  max-height: 160px;
  overflow-y: auto;
}

.sm-quick-preview-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.sm-quick-preview-actions a,
.sm-quick-preview-actions button {
  padding: 5px 10px;
  border-radius: 2px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
}

.sm-quick-preview-open {
  background: #417abb;
  color: #ffffff;
  border: 1px solid #417abb;
}

.sm-quick-preview-close {
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
}
`;
