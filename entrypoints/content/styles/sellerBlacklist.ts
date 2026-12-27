export const sellerBlacklistStyles = `
.sm-seller-block-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  padding: 4px 8px;
  border: 1px solid #fecaca;
  border-radius: 2px;
  background: #fef2f2;
  color: #991b1b;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.sm-seller-block-btn:hover {
  background: #fee2e2;
}

.sm-seller-block-btn.is-blocked {
  background: #991b1b;
  border-color: #991b1b;
  color: #ffffff;
}

tr.sm-seller-hidden {
  display: none !important;
}
`;
