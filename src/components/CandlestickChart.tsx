"use client";

import { useEffect, useRef } from "react";
import {
  CandlestickData,
  CandlestickSeries,
  ColorType,
  HistogramData,
  HistogramSeries,
  UTCTimestamp,
  createChart
} from "lightweight-charts";
import { ChartPoint } from "@/lib/types";

export function CandlestickChart({ data }: { data: ChartPoint[] }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const chart = createChart(ref.current, {
      layout: {
        background: { type: ColorType.Solid, color: "#0d1b2a" },
        textColor: "#d6e7ff"
      },
      grid: {
        vertLines: { color: "#1c3550" },
        horzLines: { color: "#1c3550" }
      },
      width: ref.current.clientWidth,
      height: 360
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#2dd4bf",
      borderUpColor: "#2dd4bf",
      wickUpColor: "#2dd4bf",
      downColor: "#fb7185",
      borderDownColor: "#fb7185",
      wickDownColor: "#fb7185"
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: "volume" },
      priceScaleId: ""
    });

    candleSeries.setData(
      data.map(
        (item) =>
          ({
            time: item.time as UTCTimestamp,
            open: item.open,
            high: item.high,
            low: item.low,
            close: item.close
          }) satisfies CandlestickData
      )
    );

    volumeSeries.setData(
      data.map(
        (item) =>
          ({
            time: item.time as UTCTimestamp,
            value: item.volume,
            color: item.close >= item.open ? "rgba(45,212,191,0.35)" : "rgba(251,113,133,0.35)"
          }) satisfies HistogramData
      )
    );

    const resize = () => chart.applyOptions({ width: ref.current?.clientWidth ?? 0 });
    window.addEventListener("resize", resize);
    chart.timeScale().fitContent();

    return () => {
      window.removeEventListener("resize", resize);
      chart.remove();
    };
  }, [data]);

  return <div ref={ref} className="w-full overflow-hidden rounded-3xl border border-line bg-panel/80 p-2" />;
}
