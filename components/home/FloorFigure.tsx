"use client";

import { Elevator } from "@lucasmarkes/hairline/react";

/**
 * Hairline's Elevator, four floors beside an open shaft: the floor-by-floor
 * fitting a hotel orders, drawn. The pointer's height picks a floor and the car
 * travels there; with no pointer it rests (no autoplay, so nothing moves on
 * its own). On the server the box is reserved and the drawing mounts after.
 */
export default function FloorFigure() {
  return (
    <Elevator
      theme="light"
      intensity={0.4}
      label="Four floors of a hotel, fitted one floor at a time while the rest stays open"
      className="w-full"
    />
  );
}
