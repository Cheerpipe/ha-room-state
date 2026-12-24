"""Work out the time of day of a room from the sun and its light sensors.

Nothing in this package imports Home Assistant. Callers pass in readings and a
timestamp, which keeps every rule testable and lets recorded days be replayed.
"""
