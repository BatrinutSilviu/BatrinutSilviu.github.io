---
title: Minifootball Stats
kind: Match video analysis
category: product
order: 2
summary: Upload a video of a mini-football match and get possession, passes, shots, distance and advice for the next game.
stack: [Python, FastAPI, YOLOv8, OpenCV, scikit-learn, React, TypeScript]
links:
  - { label: Code on GitHub, url: https://github.com/BatrinutSilviu/MiniFootballStats }
shots:
  - { src: ../../../assets/shots/match-analysis.svg, alt: Drawing of a pitch with player positions and a heatmap and a passing move, caption: "An illustration of the analysis, not a real match" }
---

## The idea

Professional teams have analysts. Friends who play on a Thursday evening have a phone on a tripod. This app gets useful numbers out of that video.

## What it does

- **Finds and follows** the players and the ball, even when the camera moves.
- **Turns the picture into metres** after you mark the corners of the pitch once.
- **Works out the stats:** possession, passes, shots, distance, speed and heatmaps.
- **Makes clips** of the key moments and suggests drills.

Everything runs on your own computer, so the video doesn’t go to an outside service.

## What it can’t do yet

A small, fast ball is hard to see, so possession, passes and shots are estimates and the app says so. You can correct events by hand and the numbers are recalculated.
