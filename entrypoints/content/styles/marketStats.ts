export const marketStatsStyles = `
.sm-market-stats-bar {
  clear: both;
  width: 100%;
  flex-basis: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  background: #ffffff;
  border: 1px solid #dbdbdb;
  border-radius: 2px;
  padding: 6px 10px;
  margin: 6px 0;
  font-size: 11.5px;
  color: #333333;
  box-sizing: border-box;
}

.sm-market-stats-metrics {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
}

.sm-market-stat-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.sm-market-stat-label {
  color: #666666;
  font-size: 11px;
}

.sm-market-stat-val {
  font-weight: 700;
  color: #222222;
}

.sm-market-stat-val.is-bargain {
  color: #15803d;
}

.sm-market-stat-val.is-median {
  color: #417abb;
}

.sm-market-jump-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border: 1px solid #d0dbe5;
  border-radius: 2px;
  background: #f5f8fb;
  color: #2c5b91;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.sm-market-jump-btn:hover {
  background: #e9f1f9;
  border-color: #9eb9d4;
}

.sm-market-diff-badge {
  display: inline-block;
  margin-left: 4px;
  padding: 1px 4px;
  border-radius: 2px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  vertical-align: middle;
  white-space: nowrap;
}

.sm-market-diff-badge.is-bargain {
  background: #ecfdf5;
  color: #15803d;
  border: 1px solid #a7f3d0;
}

.sm-market-diff-badge.is-high {
  background: #fffbeb;
  color: #b45309;
  border: 1px solid #fde68a;
}
`;
