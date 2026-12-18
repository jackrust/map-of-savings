#Requirements
##Objective
This is a financial planning visualisation tool using the metaphor of water reservoirs. 

##The Core elements of the page

###0. Header
Title: Mapping a path to savings goals
4-way Toggle for Weekly, fortnightly, monthly, Annual focus. pre-set to annual. Treat both income and expenses in line with this toggle.

###1. Income
The user can set income and savings into two dedicated fields at the top of the page. 
Savings is a one off amount of money. Call it "Starting Savings"
Visualise it as Dam when including iconography to the page
Income is a small mountain range
In addition there should be a third input for how many years in the future we're planning. 

the money flowing towards savings goals/lakes should be = [starting savings] + [Years into the future] \* ([Income - [Expenses])

###2. Expenses
an input field and branching river which meanders off to the far edge of the map to join the Sea.
he input field represents average annual expenses

###3. Tiers
tiers are areas which  can contain 1-many lakes.
Lakes within a tier fill up at the same rate at each other representing multiple competing priorities

All lakes in each tier needs to be filled before any water/money travels to the next tier.

####4. Lakes/Goals
Lakes represent savings goals. each has an input field representing the cost of the savings goal e.g "$500,000". and an input field for the savings goal label. e.g. "Beach house"
Users can add and remove lakes.
Lakes can be dragged to different tiers. or to the bottom of the page to create a new tier.
Lakes should have a few sizes, all relative to each other, Large size for large goals, Small for small goals, medium sized for medium sized goals. You can use the largest goal as a guide to the relative sizing of the rest..

##Storage
Store all data in local browser storage.

##Design

###colour
Minimalist, use a colour scheme built around the colour "RUST", background should be light, e.g. tan, off white, parchment etc. something that works with Rust
money/water should be represented by blue (but the blue should fit with RUST and the background
Text and outlines should be something close to black

###theme
The central imagery is a river with lakes. like you mind find on a fantasy map.
e.g. the main path of money should be slightly wavy, reminiscent of a river.
The parts not filled can be a brown or grey, reminiscent of a dry river bed.
e.g. A minimalist unobtrusive wallpaper with outlines of trees and rocks and shrubbery

###Animation
Whenever any field is changed the water should animate to show the flow of money form the previous state to the new one.
Animation should be under 3s, long enough to show it's resetting, but short enough that it doesn't continue to distract the user.

###Components
Input fields, should match the style and colour of the page, but otherwise are simple input boxes.
River, a thinish blue line for filled river, a brown or grey for unfilled
Lakes, roughly oval shaped begin empty with an outline matching the outline of the river
A full lake should contain an additional highlight to show it is achieved. perhaps a continuous water ripple or wave animation to demonstrate it's full and complete.
