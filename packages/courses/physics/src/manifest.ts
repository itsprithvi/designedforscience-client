// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-physics generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = {
	"subjects": [
		{
			"id": "physics",
			"title": "Physics",
			"summary": "How the world moves, heats, shines and sparks, built up from first principles.",
			"layers": [
				{
					"id": "beginner",
					"title": "Beginner",
					"summary": "Measuring, motion, forces, energy, heat, waves and circuits: the physics of everyday things.",
					"hook": {
						"id": "hook-beginner",
						"title": "The hammer and the feather",
						"summary": "An astronaut drops a hammer and a feather on the Moon. Which one lands first?",
						"minutes": 3,
						"level": "beginner",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 6
					}
				},
				{
					"id": "intermediate",
					"title": "Intermediate",
					"summary": "Vectors, orbits, fluids, heat engines, waves, fields and light: the tools of Classes 11–12 and A Level.",
					"hook": {
						"id": "hook-intermediate",
						"title": "The monkey and the hunter",
						"summary": "A keeper fires a dart at a monkey that lets go of its branch at the same instant. Where should they aim?",
						"minutes": 3,
						"level": "intermediate",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 5
					}
				},
				{
					"id": "advanced",
					"title": "Advanced",
					"summary": "Quantum physics, the nucleus, electronics and relativity: how the world works at its smallest and fastest.",
					"hook": {
						"id": "hook-advanced",
						"title": "The clocks in GPS satellites",
						"summary": "Satellite clocks gain 38 millionths of a second a day. Does that tiny slip matter to your phone's map?",
						"minutes": 3,
						"level": "advanced",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 5
					}
				}
			],
			"modules": [
				{
					"id": "measurement",
					"num": "00",
					"title": "Measuring the World",
					"color": "sand",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-physics",
							"title": "Physics: noticing, measuring, predicting",
							"summary": "What decides how long a pendulum takes to swing? Guess, measure, find the pattern and predict a swing you have never timed.",
							"minutes": 9,
							"level": "beginner",
							"open": true,
							"version": 1,
							"requires": [],
							"stepCount": 9
						},
						{
							"id": "si-units",
							"title": "Units: why the whole world uses the metre",
							"summary": "A plane ran out of fuel because 22,300 meant pounds, not kilograms. See why every measurement needs a unit, and why the world agreed on one set.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-physics"
							],
							"stepCount": 9
						},
						{
							"id": "measuring-length",
							"title": "Rulers, vernier callipers and screw gauges",
							"summary": "A ruler says a marble is “between 15 and 16 mm”. Two clever scales read it to 0.1 mm, and a wire to 0.01 mm.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units"
							],
							"stepCount": 8
						},
						{
							"id": "measuring-time",
							"title": "Clocks, pendulums and timing",
							"summary": "How does a stopwatch know how long a second is? Meet the clocks inside the Earth, a pendulum, a watch and an atom, then time a race fairly.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units"
							],
							"stepCount": 8
						},
						{
							"id": "mass-volume-density",
							"title": "Mass, volume and density: sink or float?",
							"summary": "A 30 kg log floats and a 5 g nail sinks. Measure mass and volume, and find the one number that decides sink or float.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units",
								"measuring-length"
							],
							"stepCount": 10
						},
						{
							"id": "powers-of-ten",
							"title": "Powers of ten: from atoms to galaxies",
							"summary": "An atom and our galaxy are 31 steps of × 10 apart. Count in steps of ten to write, picture and compare any size in the universe.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units"
							],
							"stepCount": 9
						},
						{
							"id": "errors-and-uncertainty",
							"title": "Every measurement is a range: errors",
							"summary": "Five friends time the same pendulum and get five different answers. Find the best value, say how sure you are, and spot the errors averaging can’t fix.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"measuring-length",
								"measuring-time"
							],
							"stepCount": 8
						},
						{
							"id": "dimensional-analysis",
							"title": "Checking formulas with dimensions",
							"summary": "Three friends write three formulas, and only one can be right. Find it without doing an experiment, then learn why a pendulum’s mass never matters.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units",
								"mass-volume-density"
							],
							"stepCount": 8
						},
						{
							"id": "graphs-of-data",
							"title": "From a table of readings to a best-fit line",
							"summary": "Hang weights on a spring, plot the readings, spot the odd one out and draw the best-fit line. Then read off a stretch you never measured.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"errors-and-uncertainty"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "motion",
					"num": "01",
					"title": "Motion",
					"color": "green",
					"layer": "beginner",
					"lessons": [
						{
							"id": "position-and-distance",
							"title": "Where is it? Position, distance, displacement",
							"summary": "Riya walks to the shop and part of the way back. How far did she go? There are two right answers, and you will learn when to use each.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"si-units"
							],
							"stepCount": 8
						},
						{
							"id": "speed",
							"title": "Speed: distance per second",
							"summary": "Riya walked farther, but Arjun was quicker. Find out how to compare any two trips, and why 72 km/h is the same as 20 m/s.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"position-and-distance"
							],
							"stepCount": 8
						},
						{
							"id": "velocity",
							"title": "Velocity: speed with a direction",
							"summary": "A cyclone moves at 15 km/h. Will it reach the city? Speed alone can’t say. Velocity adds the one thing missing, the direction.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"speed"
							],
							"stepCount": 8
						},
						{
							"id": "distance-time-graphs",
							"title": "Reading motion from a distance-time graph",
							"summary": "One line on a graph tells the whole story of Asha’s bike ride. Learn to read when she was fast, when she stopped and when she turned for home.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"velocity",
								"graphs-of-data"
							],
							"stepCount": 8
						},
						{
							"id": "acceleration",
							"title": "Acceleration: how fast velocity changes",
							"summary": "The light turns green. A car reaches 20 m/s and a scooter only 12 m/s, yet the scooter has the bigger acceleration. Find out why.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"velocity"
							],
							"stepCount": 8
						},
						{
							"id": "velocity-time-graphs",
							"title": "Velocity-time graphs: slope and area",
							"summary": "A metro train runs between two stations. One graph of its speedometer tells you how hard it sped up and how far apart the stations are.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"acceleration",
								"distance-time-graphs"
							],
							"stepCount": 9
						},
						{
							"id": "equations-of-motion",
							"title": "The three equations of motion",
							"summary": "A car joins the highway, speeding up as it goes. Three short equations, read straight off its velocity-time graph, tell you how fast and how far without drawing anything.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"velocity-time-graphs"
							],
							"stepCount": 9
						},
						{
							"id": "free-fall",
							"title": "Free fall: everything drops at 9.8 m/s²",
							"summary": "Drop a hammer and a feather on the Moon and they land together. Find out why, and use falling to measure a bridge and your own reaction time.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"equations-of-motion"
							],
							"stepCount": 9
						},
						{
							"id": "relative-velocity",
							"title": "Relative velocity: trains, boats and rain",
							"summary": "A train on the next track can crawl past you or flash by at the same speed. Find out why, and why rain seems to slant when you run.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"velocity"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "forces",
					"num": "02",
					"title": "Forces & Newton's Laws",
					"color": "violet",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-a-force",
							"title": "Pushes and pulls: drawing forces as arrows",
							"summary": "A kick, a catch and a squeeze have one thing in common. Learn to spot it, measure it in newtons and draw it as an arrow.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-physics"
							],
							"stepCount": 8
						},
						{
							"id": "balanced-forces",
							"title": "Balanced and unbalanced forces",
							"summary": "Two teams pull a rope as hard as they can, and nothing moves. Find out how forces add up, and when they cancel out.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force"
							],
							"stepCount": 7
						},
						{
							"id": "newtons-first-law",
							"title": "Inertia: things keep doing what they do",
							"summary": "Does a moving thing need a push to keep it going? Almost everyone thinks so, and almost everyone is wrong. Slide a puck, flick a coin and see why.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"balanced-forces",
								"velocity"
							],
							"stepCount": 8
						},
						{
							"id": "newtons-second-law",
							"title": "F = ma: push harder, speed up faster",
							"summary": "Push a shopping trolley harder and it speeds up faster. Fill it with shopping and it speeds up slower. One short rule, F = ma, says exactly how much.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"newtons-first-law",
								"acceleration"
							],
							"stepCount": 8
						},
						{
							"id": "newtons-third-law",
							"title": "Every push pushes back",
							"summary": "On the ice, a girl pushes her dad and she is the one who flies backwards. Find out why every force comes with a partner.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force"
							],
							"stepCount": 9
						},
						{
							"id": "mass-and-weight",
							"title": "Mass and weight are not the same",
							"summary": "An astronaut is far lighter on the Moon, yet there is exactly as much of her. Find out what changes, what doesn’t, and why your bathroom scale would be wrong there.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"newtons-second-law",
								"free-fall"
							],
							"stepCount": 8
						},
						{
							"id": "friction",
							"title": "Friction: the force that grips and slows",
							"summary": "Push a heavy box and nothing happens. Find the hidden force that pushes back, why it gives up at a limit, and why you could not walk without it.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"balanced-forces",
								"mass-and-weight"
							],
							"stepCount": 8
						},
						{
							"id": "free-body-diagrams",
							"title": "Free-body diagrams: one object, every force",
							"summary": "A book on a table has more forces around it than you might think. Pick one object, draw every force on it, and F = ma does the rest.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"newtons-second-law",
								"newtons-third-law"
							],
							"stepCount": 8
						},
						{
							"id": "momentum",
							"title": "Momentum and impulse",
							"summary": "Why does landing with bent knees hurt less than landing stiff? Meet momentum, and the trick behind airbags and crumple zones.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"newtons-second-law"
							],
							"stepCount": 8
						},
						{
							"id": "conservation-of-momentum",
							"title": "Collisions: momentum is never lost",
							"summary": "Carts crash, guns kick back and skaters push apart. One rule predicts how fast everything moves afterwards.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"momentum",
								"newtons-third-law"
							],
							"stepCount": 8
						},
						{
							"id": "pressure",
							"title": "Pressure: force spread over an area",
							"summary": "The same push that hardly dents your thumb drives a drawing pin into wood. Find out why spreading a force out, or squeezing it onto a point, changes everything.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force",
								"measuring-length"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "energy",
					"num": "03",
					"title": "Energy, Work & Power",
					"color": "orange",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-energy",
							"title": "Energy: stores and transfers",
							"summary": "A skater rolls down a ramp and up the other side. Follow her energy from store to store and find the one number that never changes.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-physics"
							],
							"stepCount": 9
						},
						{
							"id": "work",
							"title": "Work: force times distance",
							"summary": "Push a box of books across the floor and count the joules you hand over. Then find out why carrying a heavy bag across a room does no work on it at all.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-energy",
								"what-is-a-force"
							],
							"stepCount": 8
						},
						{
							"id": "kinetic-energy",
							"title": "Kinetic energy: why speed costs so much",
							"summary": "Two identical cars brake hard, one going twice as fast as the other. Find out why it needs four times the road to stop, and where the formula for kinetic energy comes from.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"work",
								"equations-of-motion"
							],
							"stepCount": 9
						},
						{
							"id": "potential-energy",
							"title": "Gravitational potential energy: lifting up",
							"summary": "Carry a box up the stairs, or push it up a long ramp. Which puts more energy into it? Find the formula, and the surprise that the path doesn’t matter.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"work",
								"mass-and-weight"
							],
							"stepCount": 8
						},
						{
							"id": "conservation-of-energy",
							"title": "Energy is never made or destroyed",
							"summary": "A roller coaster has no engine on the way down, yet it hits 71 km/h. Trade height for speed with energy bars, and find a speed that doesn’t care how heavy you are.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"kinetic-energy",
								"potential-energy"
							],
							"stepCount": 8
						},
						{
							"id": "power",
							"title": "Power: how fast energy moves",
							"summary": "Two friends climb the same stairs, one walking and one running. They do exactly the same work, so why is one of them far more out of breath?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"work"
							],
							"stepCount": 8
						},
						{
							"id": "efficiency",
							"title": "Efficiency: where the wasted energy goes",
							"summary": "An old 60 W bulb and a 10 W LED give the same light. Follow the energy through each with a Sankey diagram and find out why no machine ever reaches 100%.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"conservation-of-energy",
								"power"
							],
							"stepCount": 8
						},
						{
							"id": "simple-machines",
							"title": "Levers, pulleys and mechanical advantage",
							"summary": "You can’t lift a 600 N rock, but with a plank and a log you can. Find out what a machine really gives you, and what it never can.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"work",
								"efficiency"
							],
							"stepCount": 9
						},
						{
							"id": "energy-resources",
							"title": "Energy resources: from the Sun to your socket",
							"summary": "You plug in your phone. Follow its energy back through wires, turbines and coal, all the way to the Sun, and find out which resources will never run out.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"efficiency"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "heat-and-matter",
					"num": "04",
					"title": "Heat & Matter",
					"color": "blue",
					"layer": "beginner",
					"lessons": [
						{
							"id": "particle-model",
							"title": "Solids, liquids and gases: the particle model",
							"summary": "Why can you squash air in a syringe but not water? Zoom in on the tiny particles that everything is made of.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"mass-volume-density"
							],
							"stepCount": 7
						},
						{
							"id": "temperature",
							"title": "Temperature and thermometers",
							"summary": "Your two hands can disagree about the same bowl of water. Find out what temperature really measures, and how a thermometer reads it.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"particle-model"
							],
							"stepCount": 8
						},
						{
							"id": "thermal-expansion",
							"title": "Thermal expansion: why bridges have gaps",
							"summary": "Steel rails grow on a hot afternoon, and a track with no gaps can bend. Work out by how much, with one short rule.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"temperature"
							],
							"stepCount": 10
						},
						{
							"id": "internal-energy-and-heat",
							"title": "Heat is energy on the move",
							"summary": "Your chai goes cold and a glass of ice water goes warm. Follow the energy, and find out why a warm bath holds more of it than a cup of steaming tea.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"temperature",
								"what-is-energy"
							],
							"stepCount": 8
						},
						{
							"id": "specific-heat",
							"title": "Specific heat capacity: why sand heats fast",
							"summary": "At noon the beach sand burns your feet while the sea stays cool, under the same Sun. Find the number that explains it, and use it to time your kettle.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"internal-energy-and-heat"
							],
							"stepCount": 8
						},
						{
							"id": "latent-heat",
							"title": "Melting and boiling: latent heat",
							"summary": "Heat a pan of ice on a steady flame and the thermometer gets stuck at 0 °C for minutes. Where is all that energy going?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"specific-heat"
							],
							"stepCount": 8
						},
						{
							"id": "calorimetry",
							"title": "Mixing hot and cold: calorimetry",
							"summary": "Pour hot water into cold and you get something in between. Work out exactly where it lands, and why ice cools a drink far better than ice-cold water.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"specific-heat",
								"latent-heat"
							],
							"stepCount": 8
						},
						{
							"id": "conduction-convection-radiation",
							"title": "Conduction, convection and radiation",
							"summary": "Why does a steel spoon in hot tea burn your fingers while a wooden one stays cool? Meet the three ways heat travels, and the flask that stops all three.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"internal-energy-and-heat"
							],
							"stepCount": 9
						},
						{
							"id": "gas-pressure-and-volume",
							"title": "Squeezing a gas: pressure, volume, temperature",
							"summary": "Seal a syringe and push the plunger to half way. How hard does the air push back? And why do tyres gain pressure on a hot day?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"particle-model",
								"pressure",
								"temperature"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "waves-sound-light",
					"num": "05",
					"title": "Waves, Sound & Light",
					"color": "teal",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-a-wave",
							"title": "Waves carry energy, not stuff",
							"summary": "Drop a stone in a pond and the ripples reach the bank. Does the water go with them? Watch a wave pass and find out what really travels.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-energy"
							],
							"stepCount": 8
						},
						{
							"id": "wave-speed",
							"title": "Wavelength, frequency and v = fλ",
							"summary": "A boat bobs at anchor as waves roll past to the beach. Count the crests and time them, and you can say how fast the sea is moving.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-wave",
								"speed"
							],
							"stepCount": 8
						},
						{
							"id": "sound",
							"title": "Sound: a pressure wave in the air",
							"summary": "Ring a temple bell and a friend far away hears it a moment later. Does air rush from the bell to her ear? Zoom in on the air and watch what really travels.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"wave-speed",
								"particle-model"
							],
							"stepCount": 8
						},
						{
							"id": "pitch-loudness-echo",
							"title": "Pitch, loudness and echoes",
							"summary": "Shout at a cliff in the hills and your voice comes back 2 s later. What makes a sound high or low, loud or soft, and how far away is that cliff?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"sound"
							],
							"stepCount": 9
						},
						{
							"id": "reflection",
							"title": "Reflection and plane mirrors",
							"summary": "Stand 2 m from a mirror and your reflection seems to stand somewhere too. Where exactly? One simple rule about bouncing light gives the answer.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-wave"
							],
							"stepCount": 8
						},
						{
							"id": "curved-mirrors",
							"title": "Curved mirrors: spoons and shaving mirrors",
							"summary": "Look into a shiny spoon and you are upside down; turn it over and you are upright and tiny. One rule of reflection explains both, and the torch, the solar cooker and the car mirror too.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"reflection"
							],
							"stepCount": 8
						},
						{
							"id": "refraction",
							"title": "Refraction: why a straw looks bent",
							"summary": "Put a straw in a glass of water and it looks broken at the surface. Light changes speed as it enters the water, and that bends it. Find out by how much.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"reflection",
								"wave-speed"
							],
							"stepCount": 8
						},
						{
							"id": "total-internal-reflection",
							"title": "Total internal reflection and optical fibres",
							"summary": "Your messages travel as light through glass threads under the sea, round every bend. How does light, which goes in straight lines, follow a curve?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"refraction"
							],
							"stepCount": 8
						},
						{
							"id": "lenses",
							"title": "Lenses: how a magnifying glass makes an image",
							"summary": "The same magnifying glass makes a stamp look bigger, turns a far tree upside down and burns a spot of sunlight on paper. Follow two rays and see how.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"refraction"
							],
							"stepCount": 8
						},
						{
							"id": "the-eye",
							"title": "The eye, and how glasses fix it",
							"summary": "Riya can read her book but not the board, and her new glasses say −2.0. Look inside the eye to see what goes wrong, and how a thin piece of curved glass puts it right.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"lenses"
							],
							"stepCount": 8
						},
						{
							"id": "dispersion-and-colour",
							"title": "Prisms, rainbows and colour",
							"summary": "Clear glass and white sunlight, yet the wall fills with colours. Find out where they were hiding, how raindrops paint a rainbow and why a leaf looks green.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"refraction"
							],
							"stepCount": 8
						},
						{
							"id": "electromagnetic-spectrum",
							"title": "The electromagnetic spectrum: radio to gamma",
							"summary": "A thermometer placed where there is no colour at all warms up the most. Follow that clue to a whole family of invisible light, from radio waves to gamma rays.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"wave-speed",
								"dispersion-and-colour"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "electricity-and-magnetism",
					"num": "06",
					"title": "Electricity & Magnetism",
					"color": "pink",
					"layer": "beginner",
					"lessons": [
						{
							"id": "electric-charge",
							"title": "Charge: why a rubbed balloon sticks",
							"summary": "Rub a balloon on your hair and it pulls your hair up and sticks to the wall. Find the tiny charges behind the trick, and the rule they follow.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force"
							],
							"stepCount": 8
						},
						{
							"id": "current",
							"title": "Current: charge on the move",
							"summary": "Switch on a torch and the bulb lights at once. Find out what flows round the wire, how to measure it in amperes, and why the bulb never uses any of it up.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"electric-charge"
							],
							"stepCount": 8
						},
						{
							"id": "voltage",
							"title": "Voltage: energy for each charge",
							"summary": "A torch cell says 1.5 V and a wall socket gives 230 V. Find out what the volts measure, why cells add up, and why voltage is always across two points.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"current",
								"what-is-energy"
							],
							"stepCount": 8
						},
						{
							"id": "resistance-and-ohms-law",
							"title": "Resistance and Ohm’s law",
							"summary": "Slide a clip along a pencil lead and a bulb dims. Measure how hard each part pushes back against the current, and find the rule that links voltage, current and resistance.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"voltage"
							],
							"stepCount": 8
						},
						{
							"id": "series-and-parallel",
							"title": "Series and parallel circuits",
							"summary": "One broken bulb turns off a whole string of Diwali lights, yet a blown bulb at home leaves every other light on. The difference is how they are wired.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"resistance-and-ohms-law"
							],
							"stepCount": 8
						},
						{
							"id": "electrical-power",
							"title": "Electrical power, units and your bill",
							"summary": "A geyser’s label says 230 V and 2000 W. From those two numbers, work out the current in its cable, why its cord must be thick, and what it adds to the monthly bill.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"resistance-and-ohms-law",
								"power"
							],
							"stepCount": 9
						},
						{
							"id": "magnets-and-fields",
							"title": "Magnets and magnetic fields",
							"summary": "Dip a magnet in paper clips and they cling only to its ends. Find the poles, the push-and-pull rule, and the invisible field a compass can map.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force"
							],
							"stepCount": 9
						},
						{
							"id": "electromagnets",
							"title": "A current makes a magnet",
							"summary": "A scrapyard crane lifts a whole car, then drops it at the flick of a switch. Find how a current makes a magnet you can turn on and off.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"magnets-and-fields",
								"current"
							],
							"stepCount": 9
						},
						{
							"id": "motor-effect",
							"title": "The motor effect: current + magnet = push",
							"summary": "A ceiling fan has no engine and burns nothing, yet it spins all day. Put a wire carrying a current between two magnet poles and watch it jump.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"electromagnets"
							],
							"stepCount": 9
						},
						{
							"id": "generators",
							"title": "Generators: moving a magnet makes current",
							"summary": "A bicycle lamp with no battery glows while you pedal and dies when you stop. Find out how moving a magnet makes a current, and why the mains in your home flips 50 times a second.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"motor-effect"
							],
							"stepCount": 9
						},
						{
							"id": "transformers-and-mains",
							"title": "Transformers and the mains supply",
							"summary": "The grey box on the pole in your street takes in 11,000 V and sends 230 V to your home, with no moving parts. Find out how, and why power lines run at 400,000 V.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"generators",
								"electrical-power"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "vectors-and-2d-motion",
					"num": "07",
					"title": "Vectors & Motion in Two Dimensions",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "vectors-in-physics",
							"title": "Vectors: adding forces and velocities tip to tail",
							"summary": "Two friends pull one box with 30 N and 40 N. Why is the total pull 50 N, and not 70 N?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force",
								"velocity"
							],
							"stepCount": 8
						},
						{
							"id": "resolving-vectors",
							"title": "Splitting a vector into components",
							"summary": "Meera drags her suitcase with 50 N on a slanting strap. How much of that pull really moves it forward?",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"vectors-in-physics"
							],
							"stepCount": 7
						},
						{
							"id": "calculus-of-motion",
							"title": "Velocity as a slope, distance as an area",
							"summary": "An auto-rickshaw speeds away from a signal. How fast is it going at exactly 4 s, when its speed never stays the same for a moment?",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"velocity-time-graphs"
							],
							"stepCount": 9
						},
						{
							"id": "projectile-motion",
							"title": "Projectiles: two motions at once",
							"summary": "Flick one marble off a terrace and drop another at the same instant. Which lands first? The answer explains every throw, kick and six.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"resolving-vectors",
								"free-fall"
							],
							"stepCount": 8
						},
						{
							"id": "circular-motion",
							"title": "Moving in a circle: angular speed",
							"summary": "Anu and Dev ride the same merry-go-round, turning together. Why is Dev moving three times as fast?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"resolving-vectors",
								"velocity"
							],
							"stepCount": 9
						},
						{
							"id": "centripetal-force",
							"title": "Centripetal force: what keeps it turning",
							"summary": "A ball whirls round on a string at a steady speed. Why does it need a force at all, and what happens the moment the string snaps?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circular-motion",
								"newtons-second-law"
							],
							"stepCount": 8
						},
						{
							"id": "inclined-planes",
							"title": "Forces on a slope",
							"summary": "A crate of mangoes is let go halfway up a loading ramp. Will it stay or slide back down? Split its weight in two and find out.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"resolving-vectors",
								"friction",
								"free-body-diagrams"
							],
							"stepCount": 8
						},
						{
							"id": "connected-bodies",
							"title": "Pulleys, strings and connected bodies",
							"summary": "A 1 kg mass hangs over a pulley and drags a trolley across a bench. Why does the string pull with less than 9.8 N?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"free-body-diagrams",
								"inclined-planes"
							],
							"stepCount": 9
						},
						{
							"id": "collisions-in-2d",
							"title": "Elastic and inelastic collisions",
							"summary": "A cue ball clips a red ball, and the two fly apart at exactly 90°. Momentum and kinetic energy together explain why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"conservation-of-momentum",
								"kinetic-energy",
								"resolving-vectors"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "rotation-and-gravitation",
					"num": "08",
					"title": "Rotation & Gravitation",
					"color": "green",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "torque",
							"title": "Torque: the turning effect of a force",
							"summary": "Rohan pushes as hard as he can and the stuck nut won’t move. Without pushing any harder, how can he turn it?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force",
								"simple-machines"
							],
							"stepCount": 8
						},
						{
							"id": "equilibrium-and-centre-of-mass",
							"title": "Balancing: equilibrium and the centre of mass",
							"summary": "Priya weighs twice as much as her little brother. Where must she sit so the see-saw balances, and why does a tall almirah topple over?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"torque",
								"balanced-forces"
							],
							"stepCount": 8
						},
						{
							"id": "rotational-motion",
							"title": "Angular velocity and angular acceleration",
							"summary": "Switch on a ceiling fan and it takes a few seconds to reach full speed. How many turns does it make on the way?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circular-motion",
								"equations-of-motion"
							],
							"stepCount": 8
						},
						{
							"id": "moment-of-inertia",
							"title": "Moment of inertia: why mass far out is harder to spin",
							"summary": "Two rods carry the same two 2 kg balls and get the same twist. Why does one spin up four times faster than the other?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rotational-motion",
								"torque"
							],
							"stepCount": 8
						},
						{
							"id": "angular-momentum",
							"title": "Angular momentum: the spinning skater",
							"summary": "Priya spins slowly on a stool with dumbbells held out. Nobody touches her, yet when she pulls them in she whirls four times faster. Where does the spin come from?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"moment-of-inertia",
								"momentum"
							],
							"stepCount": 8
						},
						{
							"id": "rolling-motion",
							"title": "Rolling: which reaches the bottom first?",
							"summary": "A steel ring, a wooden disc and a glass marble race down the same ramp. The winner has nothing to do with which is heaviest or biggest.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"moment-of-inertia",
								"conservation-of-energy"
							],
							"stepCount": 8
						},
						{
							"id": "universal-gravitation",
							"title": "Newton’s law of gravitation",
							"summary": "The pull that drops a coconut from a palm tree also holds the Moon in the sky. Follow Newton’s test that proved it, and find the law that works for every pair of masses.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"newtons-second-law",
								"mass-and-weight"
							],
							"stepCount": 8
						},
						{
							"id": "gravitational-field-and-potential",
							"title": "Gravitational field and potential",
							"summary": "A rocket lifts a satellite 6400 km up, and mgh gets the energy wrong by a factor of two. Find out why, and meet the field and the potential that get it right.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"universal-gravitation",
								"potential-energy"
							],
							"stepCount": 8
						},
						{
							"id": "orbits-and-escape-velocity",
							"title": "Orbits, satellites and escape velocity",
							"summary": "A satellite 400 km up still feels nearly all of Earth’s gravity. So why doesn’t it fall down, and how fast would it have to go to leave for good?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"gravitational-field-and-potential",
								"centripetal-force"
							],
							"stepCount": 8
						},
						{
							"id": "keplers-laws",
							"title": "Kepler’s laws of planetary motion",
							"summary": "Halley’s comet takes 75 years to go round the Sun, yet spends only about 2 of them closer than Jupiter. Three rules explain why.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"orbits-and-escape-velocity",
								"angular-momentum"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "properties-of-matter",
					"num": "09",
					"title": "Properties of Matter",
					"color": "violet",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "hookes-law",
							"title": "Springs: Hooke’s law",
							"summary": "One weight stretches a 10 cm spring to 12 cm. How long is it with four weights? Most people say 48 cm. It’s 18 cm.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-force",
								"graphs-of-data"
							],
							"stepCount": 8
						},
						{
							"id": "elasticity",
							"title": "Stress, strain and Young’s modulus",
							"summary": "A steel wire twice as long and twice as thick carries the same load. Does it stretch more, less, or exactly the same?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hookes-law",
								"pressure"
							],
							"stepCount": 9
						},
						{
							"id": "fluid-pressure",
							"title": "Pressure in liquids grows with depth",
							"summary": "A dam wall is many times thicker at the bottom than at the top. The water explains why, and it doesn’t care how much of it there is.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"pressure",
								"mass-volume-density"
							],
							"stepCount": 8
						},
						{
							"id": "buoyancy",
							"title": "Archimedes’ principle: why ships float",
							"summary": "A lump of steel sinks, yet a 50,000-tonne steel ship floats. Find the push that holds it up, and the one rule that says how big it is.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fluid-pressure"
							],
							"stepCount": 8
						},
						{
							"id": "pascals-law",
							"title": "Pascal’s law and hydraulic lifts",
							"summary": "At a car service station, a 1500 kg car rises on a lift. The push that holds it up is about what you need to lift a bucket of water. Find out how.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fluid-pressure"
							],
							"stepCount": 8
						},
						{
							"id": "fluid-flow",
							"title": "Fluid flow: continuity and Bernoulli",
							"summary": "Water creeps along a garden hose at 1 m/s, then shoots out of the nozzle four times as fast. Find out why, and why fast-moving water and air push less.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fluid-pressure",
								"conservation-of-energy"
							],
							"stepCount": 8
						},
						{
							"id": "viscosity",
							"title": "Viscosity and terminal velocity",
							"summary": "With no air, a raindrop from a cloud 2 km up would land at 198 m/s. Real rain lands at about 9 m/s. Find out what stops it speeding up, and why honey pours so slowly.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fluid-flow",
								"friction"
							],
							"stepCount": 8
						},
						{
							"id": "surface-tension",
							"title": "Surface tension: why drops are round",
							"summary": "Steel is nearly 8 times as dense as water, yet a steel needle can lie on water without sinking. One drop of soap and it sinks. Find the stretched skin on every liquid.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fluid-pressure",
								"particle-model"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "thermodynamics",
					"num": "10",
					"title": "Thermodynamics",
					"color": "orange",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "thermal-equilibrium",
							"title": "Thermal equilibrium and the zeroth law",
							"summary": "Put a can of hot water inside a beaker of cold water. Where do the two temperatures end up, and why does a thermometer work at all?",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"temperature",
								"internal-energy-and-heat"
							],
							"stepCount": 8
						},
						{
							"id": "ideal-gas-equation",
							"title": "The ideal gas equation: PV = nRT",
							"summary": "A weather balloon rises 10 km, where the air is thin and freezing. Does it grow or shrink? One equation links a gas’s pressure, volume, temperature and amount.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"gas-pressure-and-volume"
							],
							"stepCount": 8
						},
						{
							"id": "kinetic-theory",
							"title": "Kinetic theory: pressure from molecules",
							"summary": "Nobody can time a single air molecule, yet a pressure gauge and a pair of scales tell you how fast they fly. Build the gas laws from one molecule bouncing in a box.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ideal-gas-equation",
								"momentum"
							],
							"stepCount": 8
						},
						{
							"id": "first-law",
							"title": "The first law: heat, work and internal energy",
							"summary": "A flame gives a gas 500 J of heat, but only 300 J stays inside it. Follow every joule as the gas warms up and lifts a piston, and see why a spray can goes cold.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"thermal-equilibrium",
								"work"
							],
							"stepCount": 8
						},
						{
							"id": "thermodynamic-processes",
							"title": "PV diagrams: isothermal and adiabatic",
							"summary": "Squeeze the air in a blocked bicycle pump slowly, then fast. Same squeeze, different pressure, and the fast one gets hot. A pressure–volume graph shows why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"first-law",
								"ideal-gas-equation"
							],
							"stepCount": 8
						},
						{
							"id": "heat-engines",
							"title": "Heat engines and efficiency",
							"summary": "A coal power station turns only a third of its heat into electricity and sends the rest up its cooling towers. Is that bad engineering, or is there a limit no engine can beat?",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"thermodynamic-processes",
								"efficiency"
							],
							"stepCount": 8
						},
						{
							"id": "second-law",
							"title": "The second law, refrigerators and heat pumps",
							"summary": "A fridge pulls heat out of cold food and pushes it into a warm kitchen, uphill. Find out what it pays to do that, why a heat pump gives more heat than the electricity it uses, and why no engine can beat Carnot’s.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"heat-engines"
							],
							"stepCount": 10
						},
						{
							"id": "entropy",
							"title": "Entropy: why heat flows only one way",
							"summary": "A cup of tea cools in the room, but a cool cup never warms itself up from the room, even though energy would be saved either way. Count the ways and find out why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"second-law",
								"kinetic-theory"
							],
							"stepCount": 9
						},
						{
							"id": "thermal-radiation",
							"title": "Thermal radiation: Stefan’s and Wien’s laws",
							"summary": "A blacksmith’s rod glows dull red, then orange, then yellow-white as it heats up. The colour tells you its temperature, and the glow’s power climbs far faster than you’d guess.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"conduction-convection-radiation",
								"electromagnetic-spectrum"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "oscillations-and-waves",
					"num": "11",
					"title": "Oscillations & Waves",
					"color": "blue",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "simple-harmonic-motion",
							"title": "Simple harmonic motion: the shadow of a circle",
							"summary": "A block bouncing on a spring and the shadow of a ball going round a circle move in exactly the same way. Find out why, and what it means for every oscillation.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circular-motion",
								"hookes-law"
							],
							"stepCount": 8
						},
						{
							"id": "pendulums-and-springs",
							"title": "Pendulums and springs: what sets the period",
							"summary": "A heavier load makes a spring bounce more slowly, but a heavier bob doesn’t slow a pendulum at all. Find out why, and use a pendulum to measure gravity.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"simple-harmonic-motion"
							],
							"stepCount": 9
						},
						{
							"id": "energy-in-shm",
							"title": "Energy in an oscillator",
							"summary": "A block on a spring stops dead at each end, yet keeps going for ever. Follow its energy between the spring and the motion, and find the speed anywhere without a stopwatch.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"simple-harmonic-motion",
								"conservation-of-energy"
							],
							"stepCount": 9
						},
						{
							"id": "damping-and-resonance",
							"title": "Damping, forced oscillations and resonance",
							"summary": "A swing left alone dies away, yet small pushes at the right moments send it higher and higher. Find out where the energy goes, and why the timing of a push matters more than its size.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"energy-in-shm"
							],
							"stepCount": 9
						},
						{
							"id": "travelling-waves",
							"title": "The wave equation: y = A sin(kx − ωt)",
							"summary": "Every bit of a shaken rope does simple harmonic motion, a little later than its neighbour. Put that into one line of maths and you can say where every bit of the rope is at every moment.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"simple-harmonic-motion",
								"wave-speed"
							],
							"stepCount": 8
						},
						{
							"id": "superposition",
							"title": "Superposition and interference",
							"summary": "Two speakers play the same note, yet some seats in the hall are strangely quiet. Watch waves pass through each other and add up, and find out how sound plus sound can make silence.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"travelling-waves"
							],
							"stepCount": 8
						},
						{
							"id": "standing-waves",
							"title": "Standing waves: strings and pipes",
							"summary": "Pluck a guitar string and it plays one clear note, never a muddle of every note. Two waves running opposite ways lock into a pattern that stands still, and only a few patterns fit.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"superposition",
								"pitch-loudness-echo"
							],
							"stepCount": 9
						},
						{
							"id": "beats",
							"title": "Beats: two close notes",
							"summary": "Tune a guitar against a tuning fork and the sound goes wah, wah, wah. Two notes that are almost the same drift in and out of step, and counting the wahs tells you how far out of tune you are.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"superposition"
							],
							"stepCount": 7
						},
						{
							"id": "doppler-effect",
							"title": "The Doppler effect: the passing siren",
							"summary": "An ambulance races past and its siren drops from a high “eee” to a low “ooo”, yet the siren never changes its note. Watch the waves bunch up in front of it and spread out behind it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"travelling-waves",
								"relative-velocity"
							],
							"stepCount": 7
						}
					]
				},
				{
					"id": "electrostatics-and-circuits",
					"num": "12",
					"title": "Electric Fields & Circuits",
					"color": "teal",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "coulombs-law",
							"title": "Coulomb’s law",
							"summary": "Two charged balls push each other apart. Move them twice as far apart and the push drops to a quarter. Find the law behind it, and how it compares with gravity.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electric-charge",
								"universal-gravitation"
							],
							"stepCount": 8
						},
						{
							"id": "electric-field",
							"title": "Electric fields and field lines",
							"summary": "A charge pushes on anything you bring near it, before you even bring it. Describe that waiting push at every point, draw it as field lines, and find out where it cancels.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"coulombs-law",
								"vectors-in-physics"
							],
							"stepCount": 9
						},
						{
							"id": "gauss-law",
							"title": "Gauss’s law: counting field lines",
							"summary": "A metal dome holds enough charge to make your hair stand on end, yet inside it the field is exactly zero. Count field lines through closed surfaces to see why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electric-field"
							],
							"stepCount": 9
						},
						{
							"id": "electric-potential",
							"title": "Electric potential and equipotentials",
							"summary": "Pushing a charge towards another one stores energy, like lifting a weight. Measure that energy per coulomb, the potential, map it as contour lines, and see how it gives the field.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electric-field",
								"gravitational-field-and-potential"
							],
							"stepCount": 10
						},
						{
							"id": "capacitors",
							"title": "Capacitors: storing charge",
							"summary": "Two metal plates with a gap between them can hold charge, ready to dump it in a flash. Find out how much they hold, and why a real capacitor is a long strip of foil rolled up tight.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electric-potential"
							],
							"stepCount": 9
						},
						{
							"id": "dielectrics-and-energy",
							"title": "Dielectrics and the energy in a capacitor",
							"summary": "A camera flash stores a few joules in a capacitor and lets them go in a thousandth of a second. Find how much energy a capacitor holds, and why slipping glass between its plates changes everything.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"capacitors"
							],
							"stepCount": 8
						},
						{
							"id": "resistivity-and-drift",
							"title": "Drift velocity and resistivity",
							"summary": "The electrons carrying 2 A through a wire crawl along at about a seventh of a millimetre each second. Work out that speed from scratch, and see how it leads to the resistance of any wire.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"resistance-and-ohms-law",
								"electric-field"
							],
							"stepCount": 8
						},
						{
							"id": "emf-and-internal-resistance",
							"title": "EMF and internal resistance",
							"summary": "A 9 V battery reads 9 V on its own, but only 8 V once it lights something. Find where the missing volt goes, and why car headlights dim when the engine starts.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"series-and-parallel",
								"voltage"
							],
							"stepCount": 8
						},
						{
							"id": "kirchhoffs-laws",
							"title": "Kirchhoff’s laws",
							"summary": "Two batteries feed one lamp, and the series and parallel rules give up. Two laws, one for charge and one for energy, find every current in any circuit.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"emf-and-internal-resistance"
							],
							"stepCount": 8
						},
						{
							"id": "wheatstone-and-potentiometer",
							"title": "The Wheatstone bridge and potentiometer",
							"summary": "A kitchen scale notices a resistance change of 0.1%, far smaller than any ordinary meter can read. The trick is to balance a circuit until a needle reads exactly zero.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"kirchhoffs-laws"
							],
							"stepCount": 9
						},
						{
							"id": "rc-circuits",
							"title": "Charging and discharging a capacitor",
							"summary": "Switch a phone charger off at the wall and its little light fades instead of going out at once. A capacitor is emptying through a resistor, and one number, RC, says how fast.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"capacitors",
								"kirchhoffs-laws"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "magnetism-and-induction",
					"num": "13",
					"title": "Magnetism & Electromagnetic Induction",
					"color": "pink",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "magnetic-force-on-charges",
							"title": "The force on a moving charge",
							"summary": "A magnet never touches a proton, yet it bends its path. Find which way the push points, how strong it is, and why it never speeds the proton up.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"motor-effect",
								"electric-field"
							],
							"stepCount": 9
						},
						{
							"id": "charges-in-magnetic-fields",
							"title": "Circling charges: the cyclotron",
							"summary": "A magnetic field bends a proton into a circle. Find how big the circle is, why every lap takes the same time, and how a cyclotron uses that to make protons fly.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"magnetic-force-on-charges",
								"centripetal-force"
							],
							"stepCount": 9
						},
						{
							"id": "field-of-a-current",
							"title": "The magnetic field of a current: Biot–Savart",
							"summary": "One wire from a rooftop solar panel carries 10 A. Is its magnetic field stronger than Earth’s? Find how strong a current’s field is, piece by piece.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electromagnets",
								"magnetic-force-on-charges"
							],
							"stepCount": 9
						},
						{
							"id": "amperes-law",
							"title": "Ampère’s law and the solenoid",
							"summary": "An MRI scanner needs a field of 1.5 T, the same everywhere inside its tube. Walk round a current, add up the field, and find how a long coil makes it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"field-of-a-current"
							],
							"stepCount": 9
						},
						{
							"id": "force-between-currents",
							"title": "Why two wires attract",
							"summary": "Two wires carrying current pull on each other, though neither is charged. Find out why, which way, how hard, and how this once defined the ampere.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"field-of-a-current"
							],
							"stepCount": 8
						},
						{
							"id": "magnetic-materials",
							"title": "Dia-, para- and ferromagnetism",
							"summary": "An MRI magnet can yank a steel trolley across the room, yet you lie inside it and feel nothing. Find out how every material answers a magnetic field, and why iron shouts while water whispers.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"magnets-and-fields",
								"field-of-a-current"
							],
							"stepCount": 8
						},
						{
							"id": "faradays-law",
							"title": "Faraday’s law: changing flux makes voltage",
							"summary": "A phone charges on a pad with no wire and nothing moving. Find out what really makes an induced voltage, and calculate exactly how big it is.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"generators",
								"field-of-a-current"
							],
							"stepCount": 9
						},
						{
							"id": "lenzs-law",
							"title": "Lenz’s law and eddy currents",
							"summary": "Drop a magnet down a copper pipe and it drifts down like a feather, though copper is not magnetic. Find out which way induced currents flow, and why they always fight back.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"faradays-law",
								"conservation-of-energy"
							],
							"stepCount": 9
						},
						{
							"id": "inductance",
							"title": "Self- and mutual inductance",
							"summary": "An old tube light’s choke turns the 230 V mains into a kick of over 600 V, with one coil of wire. Find out how a coil fights changes in its own current, and where it hides the energy.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"faradays-law"
							],
							"stepCount": 8
						},
						{
							"id": "alternating-current",
							"title": "Alternating current: rms values and phasors",
							"summary": "The socket says 230 V, but the voltage swings up to 325 V and back down to −325 V fifty times a second. Find out what the 230 V really means, and how a turning arrow describes it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"generators",
								"simple-harmonic-motion"
							],
							"stepCount": 8
						},
						{
							"id": "lcr-circuits",
							"title": "LCR circuits and resonance",
							"summary": "The air around you carries dozens of radio stations at once, yet a turn of the knob picks out one. Find out how a coil and a capacitor oppose AC, why their voltages don’t add up, and how resonance tunes a radio.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"alternating-current",
								"inductance",
								"capacitors"
							],
							"stepCount": 10
						},
						{
							"id": "electromagnetic-waves",
							"title": "Maxwell’s equations and electromagnetic waves",
							"summary": "Charges shaking in a radio mast make charges shake in your radio, kilometres away, through empty space. Find the missing piece Maxwell added to the laws of electricity, and why it predicts the speed of light.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"faradays-law",
								"amperes-law",
								"electromagnetic-spectrum"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "optics",
					"num": "14",
					"title": "Optics",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "mirror-and-lens-formulas",
							"title": "The mirror and lens formulas",
							"summary": "A lens 15 cm from a candle — where do you put the screen, and how big is the flame? Two pairs of similar triangles give one rule for every lens and mirror.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"curved-mirrors",
								"lenses"
							],
							"stepCount": 9
						},
						{
							"id": "lens-power-and-combinations",
							"title": "Lens maker’s formula and power",
							"summary": "A glassmaker grinds two faces on a piece of glass. How strong will the lens be, why does it go weak under water, and what happens when you stack two lenses?",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"mirror-and-lens-formulas",
								"refraction"
							],
							"stepCount": 10
						},
						{
							"id": "optical-instruments",
							"title": "Microscopes and telescopes",
							"summary": "The Moon covers only half a degree of your sky. Two lenses make it fill ten degrees. Find out why “how big” really means “what angle”, and how microscopes and telescopes make that angle bigger.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lens-power-and-combinations",
								"the-eye"
							],
							"stepCount": 9
						},
						{
							"id": "huygens-principle",
							"title": "Huygens’ principle: every point is a source",
							"summary": "Out at sea the waves roll in at an angle, yet they reach Marina Beach almost parallel to the sand. One simple idea, that every point on a wave starts a new little wave, explains it, and proves the laws of reflection and refraction too.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"refraction",
								"travelling-waves"
							],
							"stepCount": 9
						},
						{
							"id": "youngs-double-slit",
							"title": "Young’s double slit",
							"summary": "Shine a laser through two slits and the wall shows not two lines but a whole row of stripes. Use them to measure a wave far too small to see.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"huygens-principle",
								"superposition"
							],
							"stepCount": 9
						},
						{
							"id": "diffraction",
							"title": "Diffraction and the limit of resolution",
							"summary": "Shine a laser through one narrow slit and the light spreads into a band far wider than the slit. That same spreading decides how far away you can still tell a truck’s two headlights apart.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"youngs-double-slit"
							],
							"stepCount": 8
						},
						{
							"id": "diffraction-grating",
							"title": "Diffraction gratings and spectra",
							"summary": "Shine a laser pointer through a slide ruled with 600 lines per millimetre and one dot becomes a row of five. Find out where each dot lands, why there are exactly five, and how the same trick splits white light into a rainbow.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"diffraction"
							],
							"stepCount": 9
						},
						{
							"id": "polarisation",
							"title": "Polarisation: sunglasses and screens",
							"summary": "Look at your phone through polaroid sunglasses and tilt your head, and the screen turns black. Find out which way light wiggles, why two filters can block everything, and how a third filter lets light back in.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electromagnetic-waves"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "quantum",
					"num": "15",
					"title": "Quantum Physics",
					"color": "green",
					"layer": "advanced",
					"lessons": [
						{
							"id": "photoelectric-effect",
							"title": "The photoelectric effect",
							"summary": "Bright red light can’t knock a single electron out of potassium, but dim violet light can, instantly. Explaining why changed physics — light comes in packets.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"electromagnetic-spectrum",
								"electric-potential"
							],
							"stepCount": 8
						},
						{
							"id": "photons",
							"title": "Photons: light comes in lumps, E = hf",
							"summary": "A tiny laser pointer fires about 3 000 000 000 000 000 lumps of light every second. Work out how big each lump is, how many there are, and why light is both a wave and a stream of particles.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"photoelectric-effect"
							],
							"stepCount": 9
						},
						{
							"id": "matter-waves",
							"title": "Matter waves: de Broglie",
							"summary": "Light behaves like particles. In 1924 a young French student asked the reverse question, and found that a cricket ball, a dust speck and an electron all have a wavelength.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"photons",
								"momentum"
							],
							"stepCount": 9
						},
						{
							"id": "electron-diffraction",
							"title": "Electrons diffract too",
							"summary": "Fire a beam of electrons through a film of pencil graphite and the screen glows with rings, not a dot. Use the rings to test de Broglie’s wild idea, and see why electron microscopes can show single atoms.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"matter-waves",
								"diffraction"
							],
							"stepCount": 9
						},
						{
							"id": "bohr-model",
							"title": "Bohr’s atom and line spectra",
							"summary": "Hydrogen glows in just four sharp colours, and a planet-like atom should collapse in a split second. Bohr’s rule fixes both, and predicts the colours.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"photons",
								"centripetal-force",
								"coulombs-law"
							],
							"stepCount": 8
						},
						{
							"id": "energy-levels-and-lasers",
							"title": "Energy levels, spectra and lasers",
							"summary": "Sunlight is missing a few exact colours, and a laser pointer’s photons are all identical twins. Both come from the same ladder of energy levels inside atoms.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"bohr-model"
							],
							"stepCount": 9
						},
						{
							"id": "uncertainty-principle",
							"title": "The uncertainty principle",
							"summary": "Narrow a slit to pin down where light goes through, and the beam spreads out wider. Nature will not tell you exactly where something is and exactly how it moves, both at once.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"matter-waves",
								"diffraction"
							],
							"stepCount": 9
						},
						{
							"id": "wavefunction",
							"title": "The wavefunction and probability",
							"summary": "Fire electrons one at a time and each lands at a random spot, yet thousands of them paint the same striped pattern every time. A wave of probability decides where they go.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"uncertainty-principle",
								"standing-waves"
							],
							"stepCount": 9
						},
						{
							"id": "particle-in-a-box",
							"title": "A particle in a box: why energy is quantised",
							"summary": "Tiny quantum dots glow blue and bigger ones glow red, though they are made of the same stuff. Trap an electron in a box and only a few waves fit, so only a few energies are allowed.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"wavefunction"
							],
							"stepCount": 9
						},
						{
							"id": "quantum-tunnelling",
							"title": "Tunnelling through a wall",
							"summary": "A ball rolled too slowly at a hump always rolls back. An electron with too little energy sometimes turns up on the far side of the wall. Find out how, and how often.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"particle-in-a-box"
							],
							"stepCount": 9
						},
						{
							"id": "spin-and-the-periodic-table",
							"title": "Spin, Pauli and the periodic table",
							"summary": "Neon never reacts; sodium, with just one more electron, bursts into flame in water. Spin and one rule about electrons explain why, and build the periodic table.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"energy-levels-and-lasers",
								"particle-in-a-box"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "nuclear-and-particles",
					"num": "16",
					"title": "Nuclear & Particle Physics",
					"color": "violet",
					"layer": "advanced",
					"lessons": [
						{
							"id": "the-nucleus",
							"title": "Rutherford’s gold foil: finding the nucleus",
							"summary": "Fire tiny charged bullets at gold leaf and a few bounce straight back. That surprise showed every atom has a tiny, heavy heart.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"coulombs-law",
								"powers-of-ten"
							],
							"stepCount": 8
						},
						{
							"id": "isotopes",
							"title": "Protons, neutrons and isotopes",
							"summary": "An ice cube made of water sinks in water. The reason is hidden in the nucleus, where two atoms of the same element can carry different numbers of neutrons.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"the-nucleus"
							],
							"stepCount": 8
						},
						{
							"id": "radioactivity",
							"title": "Alpha, beta and gamma",
							"summary": "In 1896 a rock of uranium blackened a photographic plate shut away in a dark drawer. Something was pouring out of its nuclei, and it came in three kinds.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes",
								"electromagnetic-spectrum"
							],
							"stepCount": 9
						},
						{
							"id": "half-life",
							"title": "Half-life and the decay law",
							"summary": "Charcoal from an ancient fire still holds a little carbon-14. How much is left tells you, to within a few decades, how many thousand years ago the fire went out.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"radioactivity"
							],
							"stepCount": 9
						},
						{
							"id": "mass-energy",
							"title": "E = mc² and binding energy",
							"summary": "A helium nucleus weighs less than the four particles it is made of. The missing mass is the key to every nuclear power station and every star.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes",
								"kinetic-energy"
							],
							"stepCount": 8
						},
						{
							"id": "fission-and-fusion",
							"title": "Fission and fusion",
							"summary": "In 1938 two chemists fired neutrons at uranium and found barium, an element far lighter. They had split the atom, and opened the way to nuclear power and to understanding the Sun.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"mass-energy"
							],
							"stepCount": 9
						},
						{
							"id": "radiation-uses-and-safety",
							"title": "Using radiation safely",
							"summary": "Doctors inject a radioactive substance to photograph your bones, and you go home the same day. Choosing the right radiation and the right half-life makes it safe.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"half-life"
							],
							"stepCount": 9
						},
						{
							"id": "the-standard-model",
							"title": "Quarks, leptons and the Standard Model",
							"summary": "Protons and neutrons are not the smallest pieces. Open them up, meet the quarks inside, and see the short list of particles that everything is built from.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes",
								"photons"
							],
							"stepCount": 9
						},
						{
							"id": "particle-accelerators",
							"title": "Accelerators and detectors",
							"summary": "Why does the Large Hadron Collider need a tunnel 27 km round? Speed protons up, bend them round, smash them together and read the tracks of what comes out.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"the-standard-model",
								"charges-in-magnetic-fields"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "electronics",
					"num": "17",
					"title": "Electronics",
					"color": "orange",
					"layer": "advanced",
					"lessons": [
						{
							"id": "semiconductors",
							"title": "Conductors, insulators and semiconductors",
							"summary": "Copper conducts, glass doesn’t, and silicon sits in between and conducts better when warm. Energy bands explain all three.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"resistivity-and-drift",
								"energy-levels-and-lasers"
							],
							"stepCount": 8
						},
						{
							"id": "doping",
							"title": "Doping: n-type and p-type",
							"summary": "Add one phosphorus atom for every million silicon atoms and the free electrons multiply millions of times. Choose the extra atom and you choose the carriers.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"semiconductors"
							],
							"stepCount": 8
						},
						{
							"id": "pn-junction",
							"title": "The p–n junction diode",
							"summary": "Join p-type and n-type silicon and a thin layer at the join builds a 0.7 V hill. Push one way and it flattens; push the other and it grows. That is a diode.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"doping",
								"electric-potential"
							],
							"stepCount": 8
						},
						{
							"id": "rectifiers",
							"title": "Rectifiers: turning AC into DC",
							"summary": "One diode keeps only the top halves of the mains wave; four diodes flip the bottom halves up too; a capacitor fills in the gaps. That is the inside of every charger.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"pn-junction",
								"alternating-current"
							],
							"stepCount": 8
						},
						{
							"id": "special-diodes",
							"title": "LEDs, solar cells and Zener diodes",
							"summary": "A red LED lights at 1.9 V and a blue one needs 2.7 V. The energy gap explains why, and run backwards, the same junction becomes a solar cell.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"pn-junction",
								"photons"
							],
							"stepCount": 8
						},
						{
							"id": "transistors",
							"title": "Transistors: switches and amplifiers",
							"summary": "A light sensor can only give a couple of milliamperes, but the garden lamp needs 100 mA. A transistor lets the tiny current control the big one.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"pn-junction"
							],
							"stepCount": 8
						},
						{
							"id": "logic-gates",
							"title": "Logic gates: AND, OR, NOT",
							"summary": "A motorbike won’t start with its side stand down. Tiny transistor circuits called gates make that decision, and every decision inside a phone.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"transistors"
							],
							"stepCount": 8
						},
						{
							"id": "communication-systems",
							"title": "Signals, modulation and communication",
							"summary": "A cricket commentary reaches a radio 500 km away in under 2 milliseconds. Find out how a voice rides a radio wave, and why digital signals beat noise.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"electromagnetic-waves",
								"logic-gates"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "relativity-and-cosmos",
					"num": "18",
					"title": "Relativity & the Universe",
					"color": "blue",
					"layer": "advanced",
					"lessons": [
						{
							"id": "frames-of-reference",
							"title": "Frames of reference: who is really moving?",
							"summary": "Toss a ball up on a moving train and it lands back in your hand. To someone on the platform it flew 5 m. Who is right?",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"relative-velocity",
								"newtons-first-law"
							],
							"stepCount": 8
						},
						{
							"id": "speed-of-light",
							"title": "Light’s speed is the same for everyone",
							"summary": "A spaceship flying at half the speed of light switches on its torch. Speeds should add, so Earth should see the light go 1.5 times faster. It doesn’t.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"frames-of-reference",
								"electromagnetic-waves"
							],
							"stepCount": 8
						},
						{
							"id": "time-dilation",
							"title": "Moving clocks run slow: the light clock",
							"summary": "Muons are made 10 km up and live only 2.2 millionths of a second, too short to reach the ground even at light speed. Yet they rain down on you every minute. A clock made of light explains how.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"speed-of-light"
							],
							"stepCount": 8
						},
						{
							"id": "length-contraction",
							"title": "Moving rulers shrink",
							"summary": "A muon is born 10 km up and lives only 2.2 microseconds by its own clock. To the muon, its clock is perfectly normal. So how does it reach the ground?",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"time-dilation"
							],
							"stepCount": 8
						},
						{
							"id": "relativistic-energy",
							"title": "Energy, momentum and E = mc²",
							"summary": "Give an electron enough energy and Newton says it should fly at 1.4 times the speed of light. It doesn’t. Where does the energy go?",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"length-contraction",
								"mass-energy"
							],
							"stepCount": 8
						},
						{
							"id": "general-relativity",
							"title": "Gravity as curved spacetime",
							"summary": "GPS satellite clocks run fast, though moving clocks should run slow. Einstein’s answer: gravity bends light, slows time and is really the shape of spacetime.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"time-dilation",
								"gravitational-field-and-potential"
							],
							"stepCount": 9
						},
						{
							"id": "stars",
							"title": "Stars: brightness, colour and the HR diagram",
							"summary": "Every star is only a dot of light, yet from that dot astronomers work out how hot it is, how big, how powerful, and how long it will live.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"thermal-radiation",
								"fission-and-fusion"
							],
							"stepCount": 10
						},
						{
							"id": "expanding-universe",
							"title": "Redshift and the expanding universe",
							"summary": "Hydrogen’s red line sits at 656 nm in every lab, but in a far galaxy’s light it turns up at 678 nm. That small shift tells you the galaxy is racing away, and that the whole universe is growing.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"doppler-effect",
								"stars"
							],
							"stepCount": 8
						},
						{
							"id": "big-bang",
							"title": "The Big Bang and the cosmic background",
							"summary": "Run the expanding universe backwards and everything was once squeezed together, unimaginably hot. That fire still glows faintly in every direction, and you can work out its temperature.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"expanding-universe",
								"thermal-radiation"
							],
							"stepCount": 8
						}
					]
				}
			]
		}
	],
	"categories": [
		{
			"id": "transport",
			"title": "Transport",
			"summary": "Seatbelts, stopping distances and passing sirens."
		},
		{
			"id": "home",
			"title": "At home",
			"summary": "Electricity bills, pressure cookers and microwave ovens."
		},
		{
			"id": "space",
			"title": "Space",
			"summary": "Floating astronauts, Moon jumps and the shrinking Sun."
		},
		{
			"id": "nature",
			"title": "Nature",
			"summary": "Rainbows, blue skies, icebergs and old bones."
		},
		{
			"id": "energy",
			"title": "Energy",
			"summary": "Solar panels and nuclear fuel."
		},
		{
			"id": "tech",
			"title": "Tech",
			"summary": "Optical fibres, noise-cancelling headphones and chargers."
		},
		{
			"id": "ideas",
			"title": "Big ideas",
			"summary": "Relativity, quantum weirdness and entropy, without the myths."
		}
	],
	"cases": [
		{
			"category": "transport",
			"uses": [
				"momentum",
				"newtons-second-law"
			],
			"lesson": {
				"id": "seatbelts-and-airbags",
				"title": "Why a seatbelt saves your life",
				"summary": "A crash at 50 km/h, the same change in momentum either way, and why stretching the stop from 0.01 s to 0.15 s cuts the force fifteen times.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "transport",
			"uses": [
				"equations-of-motion",
				"kinetic-energy"
			],
			"lesson": {
				"id": "stopping-distance",
				"title": "Twice the speed, four times the stop",
				"summary": "At 50 km/h a car stops in about 35 m. At 100 km/h it is not 70 m but nearly 100 m. Find out where the extra distance comes from.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "transport",
			"uses": [
				"doppler-effect",
				"wave-speed"
			],
			"lesson": {
				"id": "ambulance-siren",
				"title": "Why a passing siren drops in pitch",
				"summary": "An ambulance’s siren sounds higher as it races towards you and lower as it drives away, yet the siren never changes. Work out the two notes, and use them to find the ambulance’s speed.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "transport",
			"uses": [
				"pascals-law",
				"pressure"
			],
			"lesson": {
				"id": "hydraulic-car-lift",
				"title": "Lifting a car with one hand",
				"summary": "A mechanic raises a car by pumping a small handle. Find out how a 100 N push holds up a 10,000 N car, and what the catch is.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "transport",
			"uses": [
				"centripetal-force",
				"inclined-planes"
			],
			"lesson": {
				"id": "banked-road",
				"title": "Why mountain roads tilt on bends",
				"summary": "On a sharp ghat-road bend the road leans in, like a cycle track. With no grip at all, a car can still get round at one speed. Here is how the tilt does the turning.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"electrical-power",
				"power"
			],
			"lesson": {
				"id": "electricity-bill",
				"title": "What your electricity bill is counting",
				"summary": "Your bill charges for “units”. Find out what a unit is, why a 1.5 kW air conditioner can add ₹2,520 to a month’s bill, and what an LED bulb saves.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "home",
			"uses": [
				"electrical-power",
				"current"
			],
			"lesson": {
				"id": "fuse-rating",
				"title": "Why a heater needs a thicker wire",
				"summary": "A 2000 W room heater keeps tripping the bedroom’s 6 A circuit. Work out the current it draws, which fuse or circuit breaker it needs, and why its circuit has thicker wires.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "home",
			"uses": [
				"gas-pressure-and-volume",
				"latent-heat"
			],
			"lesson": {
				"id": "pressure-cooker",
				"title": "How a pressure cooker cooks faster",
				"summary": "Boiling water in a pan is stuck at 100 °C. Seal the lid, trap the steam, and the water boils at about 120 °C. Here is how the whistle sets the temperature.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"standing-waves",
				"wave-speed"
			],
			"lesson": {
				"id": "microwave-oven",
				"title": "The microwave’s hot spots",
				"summary": "Take the turntable out and chocolate melts in spots, not all over. The spots are a standing wave of microwaves, and their spacing lets you measure the speed of light.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"faradays-law",
				"lenzs-law"
			],
			"lesson": {
				"id": "induction-cooktop",
				"title": "A stove that heats the pan, not itself",
				"summary": "An induction cooktop boils water with no flame and no glowing ring. A changing magnetic field makes currents flow inside the pan’s base, and the pan heats itself.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"latent-heat",
				"specific-heat"
			],
			"lesson": {
				"id": "matka-cooling",
				"title": "How a clay pot cools water with no power",
				"summary": "On a 40 °C summer day, water from a clay matka tastes cool, with no fridge and no electricity. A few grams of water leaving through the clay take the heat with them.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "space",
			"uses": [
				"universal-gravitation",
				"centripetal-force",
				"free-fall"
			],
			"lesson": {
				"id": "why-astronauts-float",
				"title": "Gravity on the space station",
				"summary": "Astronauts float in the space station, yet Earth’s gravity up there is almost as strong as on the ground. They float because they are falling, all the time, and missing.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "space",
			"uses": [
				"free-fall",
				"mass-and-weight"
			],
			"lesson": {
				"id": "moon-jump",
				"title": "How high could you jump on the Moon?",
				"summary": "Your legs are the same on the Moon, but gravity is six times weaker. Work out how high you would go, and what does not change.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "space",
			"uses": [
				"mass-energy",
				"fission-and-fusion"
			],
			"lesson": {
				"id": "sun-losing-mass",
				"title": "The Sun gets lighter every second",
				"summary": "The Sun pours out light, and energy has mass. Work out how many tonnes it loses every second, and why it will never notice.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "space",
			"uses": [
				"time-dilation",
				"general-relativity"
			],
			"lesson": {
				"id": "gps-clocks",
				"title": "Why GPS satellites fix their clocks",
				"summary": "GPS works by timing radio signals to a millionth of a second. Up in orbit, time itself runs at a different rate, so the satellite clocks are tuned before launch.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"refraction",
				"dispersion-and-colour"
			],
			"lesson": {
				"id": "rainbow-angle",
				"title": "Why a rainbow is always a circle",
				"summary": "Every rainbow is part of a circle, and its centre is always in the same place. Find out where, and why you can never reach its end.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"electromagnetic-spectrum",
				"wave-speed"
			],
			"lesson": {
				"id": "blue-sky",
				"title": "Why the sky is blue and sunsets are red",
				"summary": "The same white sunlight makes a blue sky at noon and a red Sun at sunset. Find the one rule about wavelength that explains both.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"buoyancy",
				"mass-volume-density"
			],
			"lesson": {
				"id": "iceberg-tip",
				"title": "How much of an iceberg is hidden?",
				"summary": "“Only the tip of the iceberg” is real physics. Use density and Archimedes’ principle to find exactly how much ice hides under the sea.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"voltage",
				"resistance-and-ohms-law"
			],
			"lesson": {
				"id": "birds-on-wires",
				"title": "Why birds on power lines don’t get a shock",
				"summary": "A sparrow sits happily on a wire at 11,000 V. Find out why it feels nothing, and why the same wire would kill a person who touched it from the ground.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"half-life",
				"isotopes"
			],
			"lesson": {
				"id": "carbon-dating",
				"title": "How we know a bone is 11,000 years old",
				"summary": "Nobody wrote a date on a bone from a cave, yet a lab can say it is over 11,000 years old. The clock is a rare kind of carbon that runs down at a fixed rate.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"sound",
				"speed"
			],
			"lesson": {
				"id": "lightning-distance",
				"title": "Counting seconds after lightning",
				"summary": "See the flash, count the seconds, hear the thunder. That count tells you how far away the storm is. Here is the 3-second rule and why it works.",
				"minutes": 5,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "nature",
			"uses": [
				"travelling-waves",
				"wave-speed"
			],
			"lesson": {
				"id": "tsunami-speed",
				"title": "Why a tsunami crosses an ocean in hours",
				"summary": "Out at sea a tsunami is a low hump you could sail over, yet it races along at the speed of a jet. Find out why the depth sets its speed, and why it piles up at the coast.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "energy",
			"uses": [
				"power",
				"efficiency",
				"electrical-power"
			],
			"lesson": {
				"id": "solar-panel-roof",
				"title": "How many solar panels does a home need?",
				"summary": "Sunlight pours about 1000 W onto every square metre of a roof. Work out how much of it a panel turns into electricity, and how many panels cover a home’s monthly units.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "energy",
			"uses": [
				"fission-and-fusion",
				"mass-energy"
			],
			"lesson": {
				"id": "nuclear-fuel",
				"title": "1 kg of uranium vs 2,700 tonnes of coal",
				"summary": "A lump of uranium smaller than a fist can give as much heat as a train of coal wagons. Count the nuclei and see why.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "energy",
			"uses": [
				"potential-energy",
				"power",
				"efficiency"
			],
			"lesson": {
				"id": "hydroelectric-dam",
				"title": "Power from falling water",
				"summary": "A dam turns the energy of falling water into electricity. Work out how much power one cubic metre a second brings, and how much of it reaches the wires.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "tech",
			"uses": [
				"total-internal-reflection",
				"refraction",
				"speed"
			],
			"lesson": {
				"id": "fibre-optic-internet",
				"title": "Light in a glass thread",
				"summary": "Internet cables carry light through glass inside glass. Find the angle that keeps the light trapped, and how long a message takes to cross 1000 km.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "tech",
			"uses": [
				"superposition",
				"wave-speed"
			],
			"lesson": {
				"id": "noise-cancelling-headphones",
				"title": "Silence made from sound",
				"summary": "Noise-cancelling headphones fight a hum by playing more sound. Find out what they must play, how precisely it must be timed, and why voices still get through.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "tech",
			"uses": [
				"transformers-and-mains",
				"rectifiers"
			],
			"lesson": {
				"id": "phone-charger",
				"title": "From 230 V AC to 5 V DC",
				"summary": "The socket gives 230 V that swings both ways 50 times a second. Your phone wants a steady 5 V. Open up the charger (on screen, never for real) and follow the voltage through it.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "tech",
			"uses": [
				"electrical-power",
				"current",
				"voltage"
			],
			"lesson": {
				"id": "phone-battery",
				"title": "What 5000 mAh really means",
				"summary": "Phone boxes boast about milliamp-hours. Find out what that number counts, how much energy is really in the battery, and the fastest a 20 W charger could ever fill it.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "ideas",
			"uses": [
				"universal-gravitation",
				"time-dilation",
				"general-relativity"
			],
			"lesson": {
				"id": "general-relativity-simplified",
				"title": "General relativity: gravity isn’t a pull",
				"summary": "Most of us picture gravity as an invisible rope pulling things down. Einstein’s picture is stranger: mass bends space and time, and falling things go as straight as they can.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"speed-of-light",
				"time-dilation"
			],
			"lesson": {
				"id": "special-relativity",
				"title": "Special relativity: moving clocks really run slow",
				"summary": "“Time slows down near light speed” sounds like a trick of the eye, or something that never touches real life. It is neither: it keeps particles alive and your phone’s map accurate.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"relativistic-energy",
				"mass-energy",
				"fission-and-fusion"
			],
			"lesson": {
				"id": "e-equals-mc2",
				"title": "E = mc²: not just about bombs",
				"summary": "The world’s most famous equation is usually filed under “atom bombs”. It is really about everything: a cup of tea gets heavier as it heats up.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"expanding-universe",
				"big-bang"
			],
			"lesson": {
				"id": "big-bang-simplified",
				"title": "The Big Bang wasn’t an explosion in space",
				"summary": "Picture the Big Bang and you probably see a bomb going off in the dark. The real idea has no centre and no blast: space itself has been stretching, everywhere at once.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"newtons-first-law",
				"balanced-forces",
				"friction"
			],
			"lesson": {
				"id": "newtons-first-law-simplified",
				"title": "Newton’s first law: moving needs no push",
				"summary": "Most of us feel that a moving thing needs a push to keep going. Newton said the opposite: it keeps going until something stops it.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"newtons-third-law",
				"free-body-diagrams",
				"friction"
			],
			"lesson": {
				"id": "newtons-third-law-simplified",
				"title": "Newton’s third law: why the horse can still pull the cart",
				"summary": "If every push has an equal push back, how does anything ever move? The answer is one small word most people miss: “on”.",
				"minutes": 7,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"free-fall",
				"mass-and-weight",
				"newtons-second-law"
			],
			"lesson": {
				"id": "heavy-and-light-fall",
				"title": "Do heavy things fall faster? Not without air",
				"summary": "Drop a ball and a feather and the ball wins. But take the air away and a hammer and a feather land together, as an astronaut showed on the Moon.",
				"minutes": 7,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"conservation-of-energy",
				"potential-energy",
				"kinetic-energy",
				"efficiency"
			],
			"lesson": {
				"id": "energy-is-never-used-up",
				"title": "Energy is never used up (so what runs out?)",
				"summary": "Batteries go flat and fuel burns away, yet physics says energy can never be destroyed. Follow 98 joules from start to finish and see where it really goes.",
				"minutes": 7,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"kinetic-theory",
				"second-law",
				"entropy"
			],
			"lesson": {
				"id": "second-law-of-thermodynamics",
				"title": "The second law: entropy isn’t mess",
				"summary": "“Entropy is disorder, and life breaks the rule.” Not quite. Entropy counts hidden arrangements, and a growing tree obeys the second law perfectly.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"superposition",
				"matter-waves",
				"uncertainty-principle"
			],
			"lesson": {
				"id": "uncertainty-principle-simplified",
				"title": "The uncertainty principle: not clumsy measuring",
				"summary": "Most people think we can’t pin down an electron because looking at it knocks it about. The real reason is stranger: it has no sharp position and sharp speed to find.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"youngs-double-slit",
				"matter-waves",
				"wavefunction"
			],
			"lesson": {
				"id": "schrodingers-cat",
				"title": "Schrödinger’s cat: a warning, not a zombie",
				"summary": "The famous cat is not “alive and dead until you look”. Schrödinger meant it to show how absurd that idea sounds, and the real story of why big things never look quantum is better.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"photons",
				"wavefunction"
			],
			"lesson": {
				"id": "quantum-entanglement",
				"title": "Entanglement: no faster-than-light phone",
				"summary": "Entangled particles are linked more tightly than anything in everyday life, but you still can’t use them to text Mars instantly. Here is why.",
				"minutes": 8,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 9
			}
		}
	]
};

/** Every lesson and case study: one loader per file, each its own small download. */
export const loaders: Record<string, () => Promise<{ default: unknown }>> = {
	"acceleration": () => import("./subjects/physics/01-motion/05-acceleration"),
	"alternating-current": () => import("./subjects/physics/13-magnetism-and-induction/10-alternating-current"),
	"ambulance-siren": () => import("./cases/ambulance-siren"),
	"amperes-law": () => import("./subjects/physics/13-magnetism-and-induction/04-amperes-law"),
	"angular-momentum": () => import("./subjects/physics/08-rotation-and-gravitation/05-angular-momentum"),
	"balanced-forces": () => import("./subjects/physics/02-forces/02-balanced-forces"),
	"banked-road": () => import("./cases/banked-road"),
	"beats": () => import("./subjects/physics/11-oscillations-and-waves/08-beats"),
	"big-bang": () => import("./subjects/physics/18-relativity-and-cosmos/09-big-bang"),
	"big-bang-simplified": () => import("./ideas/big-bang-simplified"),
	"birds-on-wires": () => import("./cases/birds-on-wires"),
	"blue-sky": () => import("./cases/blue-sky"),
	"bohr-model": () => import("./subjects/physics/15-quantum/05-bohr-model"),
	"buoyancy": () => import("./subjects/physics/09-properties-of-matter/04-buoyancy"),
	"calculus-of-motion": () => import("./subjects/physics/07-vectors-and-2d-motion/03-calculus-of-motion"),
	"calorimetry": () => import("./subjects/physics/04-heat-and-matter/07-calorimetry"),
	"capacitors": () => import("./subjects/physics/12-electrostatics-and-circuits/05-capacitors"),
	"carbon-dating": () => import("./cases/carbon-dating"),
	"centripetal-force": () => import("./subjects/physics/07-vectors-and-2d-motion/06-centripetal-force"),
	"charges-in-magnetic-fields": () => import("./subjects/physics/13-magnetism-and-induction/02-charges-in-magnetic-fields"),
	"circular-motion": () => import("./subjects/physics/07-vectors-and-2d-motion/05-circular-motion"),
	"collisions-in-2d": () => import("./subjects/physics/07-vectors-and-2d-motion/09-collisions-in-2d"),
	"communication-systems": () => import("./subjects/physics/17-electronics/08-communication-systems"),
	"conduction-convection-radiation": () => import("./subjects/physics/04-heat-and-matter/08-conduction-convection-radiation"),
	"connected-bodies": () => import("./subjects/physics/07-vectors-and-2d-motion/08-connected-bodies"),
	"conservation-of-energy": () => import("./subjects/physics/03-energy/05-conservation-of-energy"),
	"conservation-of-momentum": () => import("./subjects/physics/02-forces/10-conservation-of-momentum"),
	"coulombs-law": () => import("./subjects/physics/12-electrostatics-and-circuits/01-coulombs-law"),
	"current": () => import("./subjects/physics/06-electricity-and-magnetism/02-current"),
	"curved-mirrors": () => import("./subjects/physics/05-waves-sound-light/06-curved-mirrors"),
	"damping-and-resonance": () => import("./subjects/physics/11-oscillations-and-waves/04-damping-and-resonance"),
	"dielectrics-and-energy": () => import("./subjects/physics/12-electrostatics-and-circuits/06-dielectrics-and-energy"),
	"diffraction": () => import("./subjects/physics/14-optics/06-diffraction"),
	"diffraction-grating": () => import("./subjects/physics/14-optics/07-diffraction-grating"),
	"dimensional-analysis": () => import("./subjects/physics/00-measurement/08-dimensional-analysis"),
	"dispersion-and-colour": () => import("./subjects/physics/05-waves-sound-light/11-dispersion-and-colour"),
	"distance-time-graphs": () => import("./subjects/physics/01-motion/04-distance-time-graphs"),
	"doping": () => import("./subjects/physics/17-electronics/02-doping"),
	"doppler-effect": () => import("./subjects/physics/11-oscillations-and-waves/09-doppler-effect"),
	"e-equals-mc2": () => import("./ideas/e-equals-mc2"),
	"efficiency": () => import("./subjects/physics/03-energy/07-efficiency"),
	"elasticity": () => import("./subjects/physics/09-properties-of-matter/02-elasticity"),
	"electric-charge": () => import("./subjects/physics/06-electricity-and-magnetism/01-electric-charge"),
	"electric-field": () => import("./subjects/physics/12-electrostatics-and-circuits/02-electric-field"),
	"electric-potential": () => import("./subjects/physics/12-electrostatics-and-circuits/04-electric-potential"),
	"electrical-power": () => import("./subjects/physics/06-electricity-and-magnetism/06-electrical-power"),
	"electricity-bill": () => import("./cases/electricity-bill"),
	"electromagnetic-spectrum": () => import("./subjects/physics/05-waves-sound-light/12-electromagnetic-spectrum"),
	"electromagnetic-waves": () => import("./subjects/physics/13-magnetism-and-induction/12-electromagnetic-waves"),
	"electromagnets": () => import("./subjects/physics/06-electricity-and-magnetism/08-electromagnets"),
	"electron-diffraction": () => import("./subjects/physics/15-quantum/04-electron-diffraction"),
	"emf-and-internal-resistance": () => import("./subjects/physics/12-electrostatics-and-circuits/08-emf-and-internal-resistance"),
	"energy-in-shm": () => import("./subjects/physics/11-oscillations-and-waves/03-energy-in-shm"),
	"energy-is-never-used-up": () => import("./ideas/energy-is-never-used-up"),
	"energy-levels-and-lasers": () => import("./subjects/physics/15-quantum/06-energy-levels-and-lasers"),
	"energy-resources": () => import("./subjects/physics/03-energy/09-energy-resources"),
	"entropy": () => import("./subjects/physics/10-thermodynamics/08-entropy"),
	"equations-of-motion": () => import("./subjects/physics/01-motion/07-equations-of-motion"),
	"equilibrium-and-centre-of-mass": () => import("./subjects/physics/08-rotation-and-gravitation/02-equilibrium-and-centre-of-mass"),
	"errors-and-uncertainty": () => import("./subjects/physics/00-measurement/07-errors-and-uncertainty"),
	"expanding-universe": () => import("./subjects/physics/18-relativity-and-cosmos/08-expanding-universe"),
	"faradays-law": () => import("./subjects/physics/13-magnetism-and-induction/07-faradays-law"),
	"fibre-optic-internet": () => import("./cases/fibre-optic-internet"),
	"field-of-a-current": () => import("./subjects/physics/13-magnetism-and-induction/03-field-of-a-current"),
	"first-law": () => import("./subjects/physics/10-thermodynamics/04-first-law"),
	"fission-and-fusion": () => import("./subjects/physics/16-nuclear-and-particles/06-fission-and-fusion"),
	"fluid-flow": () => import("./subjects/physics/09-properties-of-matter/06-fluid-flow"),
	"fluid-pressure": () => import("./subjects/physics/09-properties-of-matter/03-fluid-pressure"),
	"force-between-currents": () => import("./subjects/physics/13-magnetism-and-induction/05-force-between-currents"),
	"frames-of-reference": () => import("./subjects/physics/18-relativity-and-cosmos/01-frames-of-reference"),
	"free-body-diagrams": () => import("./subjects/physics/02-forces/08-free-body-diagrams"),
	"free-fall": () => import("./subjects/physics/01-motion/08-free-fall"),
	"friction": () => import("./subjects/physics/02-forces/07-friction"),
	"fuse-rating": () => import("./cases/fuse-rating"),
	"gas-pressure-and-volume": () => import("./subjects/physics/04-heat-and-matter/09-gas-pressure-and-volume"),
	"gauss-law": () => import("./subjects/physics/12-electrostatics-and-circuits/03-gauss-law"),
	"general-relativity": () => import("./subjects/physics/18-relativity-and-cosmos/06-general-relativity"),
	"general-relativity-simplified": () => import("./ideas/general-relativity-simplified"),
	"generators": () => import("./subjects/physics/06-electricity-and-magnetism/10-generators"),
	"gps-clocks": () => import("./cases/gps-clocks"),
	"graphs-of-data": () => import("./subjects/physics/00-measurement/09-graphs-of-data"),
	"gravitational-field-and-potential": () => import("./subjects/physics/08-rotation-and-gravitation/08-gravitational-field-and-potential"),
	"half-life": () => import("./subjects/physics/16-nuclear-and-particles/04-half-life"),
	"heat-engines": () => import("./subjects/physics/10-thermodynamics/06-heat-engines"),
	"heavy-and-light-fall": () => import("./ideas/heavy-and-light-fall"),
	"hook-advanced": () => import("./subjects/physics/hooks/hook-advanced"),
	"hook-beginner": () => import("./subjects/physics/hooks/hook-beginner"),
	"hook-intermediate": () => import("./subjects/physics/hooks/hook-intermediate"),
	"hookes-law": () => import("./subjects/physics/09-properties-of-matter/01-hookes-law"),
	"huygens-principle": () => import("./subjects/physics/14-optics/04-huygens-principle"),
	"hydraulic-car-lift": () => import("./cases/hydraulic-car-lift"),
	"hydroelectric-dam": () => import("./cases/hydroelectric-dam"),
	"iceberg-tip": () => import("./cases/iceberg-tip"),
	"ideal-gas-equation": () => import("./subjects/physics/10-thermodynamics/02-ideal-gas-equation"),
	"inclined-planes": () => import("./subjects/physics/07-vectors-and-2d-motion/07-inclined-planes"),
	"inductance": () => import("./subjects/physics/13-magnetism-and-induction/09-inductance"),
	"induction-cooktop": () => import("./cases/induction-cooktop"),
	"internal-energy-and-heat": () => import("./subjects/physics/04-heat-and-matter/04-internal-energy-and-heat"),
	"isotopes": () => import("./subjects/physics/16-nuclear-and-particles/02-isotopes"),
	"keplers-laws": () => import("./subjects/physics/08-rotation-and-gravitation/10-keplers-laws"),
	"kinetic-energy": () => import("./subjects/physics/03-energy/03-kinetic-energy"),
	"kinetic-theory": () => import("./subjects/physics/10-thermodynamics/03-kinetic-theory"),
	"kirchhoffs-laws": () => import("./subjects/physics/12-electrostatics-and-circuits/09-kirchhoffs-laws"),
	"latent-heat": () => import("./subjects/physics/04-heat-and-matter/06-latent-heat"),
	"lcr-circuits": () => import("./subjects/physics/13-magnetism-and-induction/11-lcr-circuits"),
	"length-contraction": () => import("./subjects/physics/18-relativity-and-cosmos/04-length-contraction"),
	"lens-power-and-combinations": () => import("./subjects/physics/14-optics/02-lens-power-and-combinations"),
	"lenses": () => import("./subjects/physics/05-waves-sound-light/09-lenses"),
	"lenzs-law": () => import("./subjects/physics/13-magnetism-and-induction/08-lenzs-law"),
	"lightning-distance": () => import("./cases/lightning-distance"),
	"logic-gates": () => import("./subjects/physics/17-electronics/07-logic-gates"),
	"magnetic-force-on-charges": () => import("./subjects/physics/13-magnetism-and-induction/01-magnetic-force-on-charges"),
	"magnetic-materials": () => import("./subjects/physics/13-magnetism-and-induction/06-magnetic-materials"),
	"magnets-and-fields": () => import("./subjects/physics/06-electricity-and-magnetism/07-magnets-and-fields"),
	"mass-and-weight": () => import("./subjects/physics/02-forces/06-mass-and-weight"),
	"mass-energy": () => import("./subjects/physics/16-nuclear-and-particles/05-mass-energy"),
	"mass-volume-density": () => import("./subjects/physics/00-measurement/05-mass-volume-density"),
	"matka-cooling": () => import("./cases/matka-cooling"),
	"matter-waves": () => import("./subjects/physics/15-quantum/03-matter-waves"),
	"measuring-length": () => import("./subjects/physics/00-measurement/03-measuring-length"),
	"measuring-time": () => import("./subjects/physics/00-measurement/04-measuring-time"),
	"microwave-oven": () => import("./cases/microwave-oven"),
	"mirror-and-lens-formulas": () => import("./subjects/physics/14-optics/01-mirror-and-lens-formulas"),
	"moment-of-inertia": () => import("./subjects/physics/08-rotation-and-gravitation/04-moment-of-inertia"),
	"momentum": () => import("./subjects/physics/02-forces/09-momentum"),
	"moon-jump": () => import("./cases/moon-jump"),
	"motor-effect": () => import("./subjects/physics/06-electricity-and-magnetism/09-motor-effect"),
	"newtons-first-law": () => import("./subjects/physics/02-forces/03-newtons-first-law"),
	"newtons-first-law-simplified": () => import("./ideas/newtons-first-law-simplified"),
	"newtons-second-law": () => import("./subjects/physics/02-forces/04-newtons-second-law"),
	"newtons-third-law": () => import("./subjects/physics/02-forces/05-newtons-third-law"),
	"newtons-third-law-simplified": () => import("./ideas/newtons-third-law-simplified"),
	"noise-cancelling-headphones": () => import("./cases/noise-cancelling-headphones"),
	"nuclear-fuel": () => import("./cases/nuclear-fuel"),
	"optical-instruments": () => import("./subjects/physics/14-optics/03-optical-instruments"),
	"orbits-and-escape-velocity": () => import("./subjects/physics/08-rotation-and-gravitation/09-orbits-and-escape-velocity"),
	"particle-accelerators": () => import("./subjects/physics/16-nuclear-and-particles/09-particle-accelerators"),
	"particle-in-a-box": () => import("./subjects/physics/15-quantum/09-particle-in-a-box"),
	"particle-model": () => import("./subjects/physics/04-heat-and-matter/01-particle-model"),
	"pascals-law": () => import("./subjects/physics/09-properties-of-matter/05-pascals-law"),
	"pendulums-and-springs": () => import("./subjects/physics/11-oscillations-and-waves/02-pendulums-and-springs"),
	"phone-battery": () => import("./cases/phone-battery"),
	"phone-charger": () => import("./cases/phone-charger"),
	"photoelectric-effect": () => import("./subjects/physics/15-quantum/01-photoelectric-effect"),
	"photons": () => import("./subjects/physics/15-quantum/02-photons"),
	"pitch-loudness-echo": () => import("./subjects/physics/05-waves-sound-light/04-pitch-loudness-echo"),
	"pn-junction": () => import("./subjects/physics/17-electronics/03-pn-junction"),
	"polarisation": () => import("./subjects/physics/14-optics/08-polarisation"),
	"position-and-distance": () => import("./subjects/physics/01-motion/01-position-and-distance"),
	"potential-energy": () => import("./subjects/physics/03-energy/04-potential-energy"),
	"power": () => import("./subjects/physics/03-energy/06-power"),
	"powers-of-ten": () => import("./subjects/physics/00-measurement/06-powers-of-ten"),
	"pressure": () => import("./subjects/physics/02-forces/11-pressure"),
	"pressure-cooker": () => import("./cases/pressure-cooker"),
	"projectile-motion": () => import("./subjects/physics/07-vectors-and-2d-motion/04-projectile-motion"),
	"quantum-entanglement": () => import("./ideas/quantum-entanglement"),
	"quantum-tunnelling": () => import("./subjects/physics/15-quantum/10-quantum-tunnelling"),
	"radiation-uses-and-safety": () => import("./subjects/physics/16-nuclear-and-particles/07-radiation-uses-and-safety"),
	"radioactivity": () => import("./subjects/physics/16-nuclear-and-particles/03-radioactivity"),
	"rainbow-angle": () => import("./cases/rainbow-angle"),
	"rc-circuits": () => import("./subjects/physics/12-electrostatics-and-circuits/11-rc-circuits"),
	"rectifiers": () => import("./subjects/physics/17-electronics/04-rectifiers"),
	"reflection": () => import("./subjects/physics/05-waves-sound-light/05-reflection"),
	"refraction": () => import("./subjects/physics/05-waves-sound-light/07-refraction"),
	"relative-velocity": () => import("./subjects/physics/01-motion/09-relative-velocity"),
	"relativistic-energy": () => import("./subjects/physics/18-relativity-and-cosmos/05-relativistic-energy"),
	"resistance-and-ohms-law": () => import("./subjects/physics/06-electricity-and-magnetism/04-resistance-and-ohms-law"),
	"resistivity-and-drift": () => import("./subjects/physics/12-electrostatics-and-circuits/07-resistivity-and-drift"),
	"resolving-vectors": () => import("./subjects/physics/07-vectors-and-2d-motion/02-resolving-vectors"),
	"rolling-motion": () => import("./subjects/physics/08-rotation-and-gravitation/06-rolling-motion"),
	"rotational-motion": () => import("./subjects/physics/08-rotation-and-gravitation/03-rotational-motion"),
	"schrodingers-cat": () => import("./ideas/schrodingers-cat"),
	"seatbelts-and-airbags": () => import("./cases/seatbelts-and-airbags"),
	"second-law": () => import("./subjects/physics/10-thermodynamics/07-second-law"),
	"second-law-of-thermodynamics": () => import("./ideas/second-law-of-thermodynamics"),
	"semiconductors": () => import("./subjects/physics/17-electronics/01-semiconductors"),
	"series-and-parallel": () => import("./subjects/physics/06-electricity-and-magnetism/05-series-and-parallel"),
	"si-units": () => import("./subjects/physics/00-measurement/02-si-units"),
	"simple-harmonic-motion": () => import("./subjects/physics/11-oscillations-and-waves/01-simple-harmonic-motion"),
	"simple-machines": () => import("./subjects/physics/03-energy/08-simple-machines"),
	"solar-panel-roof": () => import("./cases/solar-panel-roof"),
	"sound": () => import("./subjects/physics/05-waves-sound-light/03-sound"),
	"special-diodes": () => import("./subjects/physics/17-electronics/05-special-diodes"),
	"special-relativity": () => import("./ideas/special-relativity"),
	"specific-heat": () => import("./subjects/physics/04-heat-and-matter/05-specific-heat"),
	"speed": () => import("./subjects/physics/01-motion/02-speed"),
	"speed-of-light": () => import("./subjects/physics/18-relativity-and-cosmos/02-speed-of-light"),
	"spin-and-the-periodic-table": () => import("./subjects/physics/15-quantum/11-spin-and-the-periodic-table"),
	"standing-waves": () => import("./subjects/physics/11-oscillations-and-waves/07-standing-waves"),
	"stars": () => import("./subjects/physics/18-relativity-and-cosmos/07-stars"),
	"stopping-distance": () => import("./cases/stopping-distance"),
	"sun-losing-mass": () => import("./cases/sun-losing-mass"),
	"superposition": () => import("./subjects/physics/11-oscillations-and-waves/06-superposition"),
	"surface-tension": () => import("./subjects/physics/09-properties-of-matter/08-surface-tension"),
	"temperature": () => import("./subjects/physics/04-heat-and-matter/02-temperature"),
	"the-eye": () => import("./subjects/physics/05-waves-sound-light/10-the-eye"),
	"the-nucleus": () => import("./subjects/physics/16-nuclear-and-particles/01-the-nucleus"),
	"the-standard-model": () => import("./subjects/physics/16-nuclear-and-particles/08-the-standard-model"),
	"thermal-equilibrium": () => import("./subjects/physics/10-thermodynamics/01-thermal-equilibrium"),
	"thermal-expansion": () => import("./subjects/physics/04-heat-and-matter/03-thermal-expansion"),
	"thermal-radiation": () => import("./subjects/physics/10-thermodynamics/09-thermal-radiation"),
	"thermodynamic-processes": () => import("./subjects/physics/10-thermodynamics/05-thermodynamic-processes"),
	"time-dilation": () => import("./subjects/physics/18-relativity-and-cosmos/03-time-dilation"),
	"torque": () => import("./subjects/physics/08-rotation-and-gravitation/01-torque"),
	"total-internal-reflection": () => import("./subjects/physics/05-waves-sound-light/08-total-internal-reflection"),
	"transformers-and-mains": () => import("./subjects/physics/06-electricity-and-magnetism/11-transformers-and-mains"),
	"transistors": () => import("./subjects/physics/17-electronics/06-transistors"),
	"travelling-waves": () => import("./subjects/physics/11-oscillations-and-waves/05-travelling-waves"),
	"tsunami-speed": () => import("./cases/tsunami-speed"),
	"uncertainty-principle": () => import("./subjects/physics/15-quantum/07-uncertainty-principle"),
	"uncertainty-principle-simplified": () => import("./ideas/uncertainty-principle-simplified"),
	"universal-gravitation": () => import("./subjects/physics/08-rotation-and-gravitation/07-universal-gravitation"),
	"vectors-in-physics": () => import("./subjects/physics/07-vectors-and-2d-motion/01-vectors-in-physics"),
	"velocity": () => import("./subjects/physics/01-motion/03-velocity"),
	"velocity-time-graphs": () => import("./subjects/physics/01-motion/06-velocity-time-graphs"),
	"viscosity": () => import("./subjects/physics/09-properties-of-matter/07-viscosity"),
	"voltage": () => import("./subjects/physics/06-electricity-and-magnetism/03-voltage"),
	"wave-speed": () => import("./subjects/physics/05-waves-sound-light/02-wave-speed"),
	"wavefunction": () => import("./subjects/physics/15-quantum/08-wavefunction"),
	"what-is-a-force": () => import("./subjects/physics/02-forces/01-what-is-a-force"),
	"what-is-a-wave": () => import("./subjects/physics/05-waves-sound-light/01-what-is-a-wave"),
	"what-is-energy": () => import("./subjects/physics/03-energy/01-what-is-energy"),
	"what-is-physics": () => import("./subjects/physics/00-measurement/01-what-is-physics"),
	"wheatstone-and-potentiometer": () => import("./subjects/physics/12-electrostatics-and-circuits/10-wheatstone-and-potentiometer"),
	"why-astronauts-float": () => import("./cases/why-astronauts-float"),
	"work": () => import("./subjects/physics/03-energy/02-work"),
	"youngs-double-slit": () => import("./subjects/physics/14-optics/05-youngs-double-slit"),
};
