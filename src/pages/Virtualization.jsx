import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import Explanation from "../components/Explanation";
import { explanations } from "../data/explanations";

function Virtualization() {
  const parentRef = useRef(null);

  // 1000 items list
  const data = Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`);

  const rowVirtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 5,
  });

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "600px 1fr",
        gap: "30px",
        padding: "20px",
        alignItems: "flex-start",
      }}
    >
      {/* ================= Virtualized List ================= */}
      <div
        ref={parentRef}
        style={{
          height: "400px",
          overflow: "auto",
          border: "1px solid #ccc",
          borderRadius: "6px",
          background: "#fff",
        }}
      >
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((row) => (
            <div
              key={row.key}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: row.size,
                transform: `translateY(${row.start}px)`,
                padding: "10px",
                boxSizing: "border-box",
                borderBottom: "1px solid #eee",
                background: "#fff",
              }}
            >
              {data[row.index]}
            </div>
          ))}
        </div>
      </div>

      <Explanation {...explanations.virtualization} />
    </div>
  );
}

export default Virtualization;
