import { useState, useEffect } from "react";

const ALL_QUESTIONS = {
  cars: [
    {q:"What does DRS stand for in Formula 1?",o:["Drag Reduction System","Dynamic Racing Speed","Downforce Reduction Sensor","Driver Response System"],a:0},
    {q:"Which company supplies the V6 hybrid power units used by Red Bull Racing from 2019 onwards?",o:["Mercedes","Ferrari","Renault","Honda"],a:3},
    {q:"What is the minimum weight of an F1 car including the driver in 2023?",o:["796 kg","740 kg","798 kg","820 kg"],a:0},
    {q:"Which team introduced the famous 'double diffuser' in 2009?",o:["McLaren","Ferrari","Brawn GP","Red Bull"],a:2},
    {q:"What fuel does a modern Formula 1 car use?",o:["Diesel","Standard petrol with bio-components","Pure ethanol","Aviation fuel"],a:1},
    {q:"How many cylinders does a modern F1 engine have?",o:["8","10","6","12"],a:2},
    {q:"What does ERS stand for in F1?",o:["Energy Recovery System","Electronic Racing Software","Engine Response Sensor","Exhaust Recirculation System"],a:0},
    {q:"Which F1 team introduced the 'F-duct' aerodynamic system in 2010?",o:["Red Bull","McLaren","Ferrari","Lotus"],a:1},
    {q:"What colour are Ferrari's Formula 1 cars?",o:["Red","Blue","Silver","Orange"],a:0},
    {q:"What is the maximum RPM allowed for a modern F1 engine?",o:["15,000 rpm","18,000 rpm","20,000 rpm","12,000 rpm"],a:1},
    {q:"Which team was the first to use a carbon fibre monocoque chassis?",o:["Ferrari","McLaren","Williams","Lotus"],a:1},
    {q:"What is the purpose of the halo device on an F1 car?",o:["Aerodynamic downforce","Driver head protection","Weight distribution","Engine cooling"],a:1},
    {q:"Which constructor won the first ever F1 Constructors' Championship in 1958?",o:["Ferrari","Vanwall","BRM","Cooper"],a:1},
    {q:"How wide is an F1 car allowed to be?",o:["1.8 metres","2.0 metres","2.2 metres","1.6 metres"],a:1},
    {q:"What does MGU-K stand for in an F1 hybrid power unit?",o:["Motor Generator Unit – Kinetic","Main Gear Unit – Kinetic","Motor Generator Universal – Kinetic","Main Generator Unit – Kinetic"],a:0},
    {q:"Which team ran the iconic JPS black and gold livery in the 1970s?",o:["McLaren","Tyrrell","Lotus","Brabham"],a:2},
    {q:"What is the maximum number of power unit elements a driver can use per season before taking a penalty?",o:["2","3","4","5"],a:1},
    {q:"Which F1 car is widely considered the most dominant of all time with 19 wins in 2023?",o:["Red Bull RB19","Mercedes W11","Ferrari F2004","McLaren MP4/4"],a:0},
    {q:"What material are the brakes on an F1 car made from?",o:["Steel","Aluminium","Carbon fibre","Ceramic"],a:2},
    {q:"What is a 'floor' on an F1 car responsible for?",o:["Driver comfort","Generating downforce via ground effect","Cooling the engine","Protecting the fuel tank"],a:1},
    {q:"Which F1 team uses the colour silver as its primary livery?",o:["Alpine","Mercedes","Williams","Haas"],a:1},
    {q:"How many litres of fuel can an F1 car carry at the start of a race?",o:["80 litres","100 litres","110 litres","120 litres"],a:2},
    {q:"What is 'understeer' in F1?",o:["The rear slides out in corners","The front loses grip and the car goes wide","The car oversteers on straights","Too much downforce on the front"],a:1},
    {q:"Which team pioneered the use of ground effect aerodynamics in the late 1970s?",o:["Ferrari","McLaren","Lotus","Brabham"],a:2},
    {q:"What does 'porpoising' refer to in modern F1?",o:["A car spinning on the grid","Bouncing caused by ground effect aerodynamics","A pit stop strategy","A tyre failure"],a:1},
    {q:"In which year was refuelling during races banned in F1?",o:["2005","2008","2010","2012"],a:2},
    {q:"Which F1 team is associated with the 'papaya orange' livery?",o:["Renault","McLaren","Force India","Haas"],a:1},
    {q:"What is the name of the crash structure at the front of an F1 car?",o:["Safety cell","Survival cell","Nose cone","Bulkhead"],a:2},
    {q:"Which team introduced the 'blown diffuser' concept that dominated in 2011?",o:["McLaren","Ferrari","Red Bull","Mercedes"],a:2},
    {q:"What is the approximate top speed of a modern F1 car?",o:["280 km/h","320 km/h","370 km/h","420 km/h"],a:2},
    {q:"Which F1 constructor has won the most Constructors' Championships?",o:["McLaren","Williams","Ferrari","Mercedes"],a:2},
    {q:"What type of gearbox do modern F1 cars use?",o:["Manual sequential","Semi-automatic sequential","Fully automatic","CVT"],a:1},
    {q:"How many gears does a modern F1 gearbox have?",o:["6","7","8","9"],a:2},
    {q:"What is the function of the MGU-H in an F1 power unit?",o:["Harvests energy from braking","Harvests energy from the turbocharger","Controls the fuel injection","Manages the front wing"],a:1},
    {q:"What colour are the cars of the Alpine F1 team?",o:["Red and white","Blue and pink","Orange and black","White and green"],a:1},
    {q:"What is a 'barge board' on an F1 car?",o:["A wing element on the rear","An aerodynamic fin near the sidepods","The front splitter","The floor panel"],a:1},
    {q:"Which team ran the distinctive high nose concept that became widespread in the 1990s?",o:["Ferrari","Williams","Tyrrell","Benetton"],a:1},
    {q:"What does 'rake angle' refer to on an F1 car?",o:["The angle of the rear wing","The front-to-rear height difference","The steering lock angle","The camber of the front tyres"],a:1},
    {q:"Which F1 car held the record for the most wins in a single season before the Red Bull RB19?",o:["McLaren MP4/4 1988","Mercedes W11 2020","Ferrari F2004","Red Bull RB9"],a:1},
    {q:"What material is the survival cell of an F1 car made from?",o:["Steel","Titanium","Carbon fibre composite","Aluminium"],a:2},
    {q:"What is 'oversteer' in an F1 car?",o:["The front pushes wide","The rear loses grip in corners","Too much front downforce","The brakes lock up"],a:1},
    {q:"Which team introduced the 'T-car' concept — a spare race car at the circuit?",o:["Ferrari","McLaren","Lotus","Cooper"],a:0},
    {q:"What is the role of the front wing on an F1 car?",o:["Generate rear downforce","Direct airflow and create front downforce","Cool the engine","Protect the driver's legs"],a:1},
    {q:"How many tyres does an F1 team receive from Pirelli per race weekend?",o:["10 sets","13 sets","15 sets","18 sets"],a:1},
    {q:"What was the first F1 car to feature a six-wheel configuration?",o:["Ferrari 312T","Brabham BT45","Tyrrell P34","March 2-4-0"],a:2},
    {q:"Which team pioneered the use of active suspension in F1?",o:["Lotus","Williams","McLaren","Benetton"],a:1},
    {q:"What does 'aero wash' mean in F1?",o:["Cleaning the car in the pit lane","Disrupted airflow from a car ahead","A type of tyre compound","A rain-specific aerodynamic setting"],a:1},
    {q:"In which decade did slick (treadless) tyres return to F1 after a ban?",o:["1990s","2000s","2010s","2020s"],a:1},
    {q:"What is the name of the safety device introduced in 2018 that sits above the driver's head?",o:["Shield","Canopy","Halo","Visor"],a:2},
    {q:"Which F1 team is nicknamed 'The Prancing Horse'?",o:["McLaren","Ferrari","Alfa Romeo","Maserati"],a:1},
    {q:"What does 'push to pass' refer to in F1?",o:["A team radio instruction","Deploying extra power from the ERS","A tyre strategy","An overtaking manoeuvre at pit lane exit"],a:1},
    {q:"Which team introduced the controversial 'mass damper' system in 2005?",o:["Ferrari","Red Bull","Renault","McLaren"],a:2},
    {q:"What is the maximum amount of fuel an F1 car can use per race (as of recent regulations)?",o:["90 kg","100 kg","110 kg","120 kg"],a:2},
    {q:"What is the name of the side structures that protect the driver in an F1 car?",o:["Side pods","Crash pylons","Safety flanks","Lateral panels"],a:0},
    {q:"Which F1 team introduced a distinctive 'shark fin' engine cover widely copied in 2017?",o:["Red Bull","Mercedes","Ferrari","Force India"],a:1},
    {q:"What does 'free air' mean for an F1 driver?",o:["Racing without DRS","Racing without a car directly ahead","Using fresh tyres","A qualifying session with no traffic"],a:1},
    {q:"What is a 'floor stay' on an F1 car?",o:["A structural support under the floor","A floor-level camera","An aerodynamic winglet","A fuel management sensor"],a:0},
    {q:"Which era of F1 cars is associated with the iconic 'turbo V6' engines from 1977–1988?",o:["The Ground Effect Era","The Turbo Era","The V10 Era","The Hybrid Era"],a:1},
    {q:"What is 'traction control' and when was it last banned in F1?",o:["A steering aid, banned 1994","A power assist, banned 2008","An electronic system managing wheelspin, banned 2008","An active suspension aid, banned 1994"],a:2},
    {q:"Which constructor made the iconic MP4/4 that won 15 of 16 races in 1988?",o:["Williams","Ferrari","McLaren","Lotus"],a:2},
    {q:"What colour are the Haas F1 cars primarily known for in their early years?",o:["Blue and white","Grey and red","Black and gold","Orange"],a:1},
    {q:"What is the purpose of 'ballast' in an F1 car?",o:["To store extra fuel","To fine-tune weight distribution","To cool the brakes","To protect the floor"],a:1},
    {q:"What is an F1 car's 'plank'?",o:["A wooden skid block under the car","A carbon floor panel","A structural beam in the chassis","A floor-mounted camera rig"],a:0},
    {q:"Which team introduced 'pull-rod rear suspension' that became dominant around 2012?",o:["McLaren","Mercedes","Red Bull","Lotus"],a:2},
    {q:"How long must an F1 gearbox last before it can be changed without penalty?",o:["3 consecutive races","4 consecutive races","5 consecutive races","6 consecutive races"],a:2},
    {q:"What does the 'parc fermé' rule mean for F1 cars?",o:["Cars must be parked nose-to-tail","No changes to the car are allowed after qualifying","Cars are weighed and fuel-checked","A designated cooling area in the pit lane"],a:1},
    {q:"What is the approximate horsepower of a modern F1 power unit?",o:["600 hp","800 hp","1000 hp","1200 hp"],a:2},
    {q:"Which F1 team introduced the 'zero keel' front suspension concept?",o:["Ferrari","McLaren","Williams","Sauber"],a:0},
    {q:"What was unique about the Brabham BT46B 'fan car'?",o:["It had six wheels","It used a fan to create ground effect suction","It had an active front wing","It used rocket fuel"],a:1},
    {q:"What does 'aero balance' refer to in F1?",o:["The weight of aerodynamic parts","The front-to-rear downforce distribution","The angle of the rear wing","The drag coefficient"],a:1},
    {q:"Which engine supplier returned to F1 in 2015 after a long absence by partnering with McLaren?",o:["BMW","Honda","Toyota","Cosworth"],a:1},
    {q:"What is 'harvesting' in the context of F1 hybrid systems?",o:["Collecting data during testing","Storing energy from braking and the turbo","Gathering tyre wear information","Recovering parts from a retired car"],a:1},
    {q:"What is the name of the mandatory safety structure behind the driver's head in an F1 car?",o:["Headrest","Roll hoop","Firewall","Head surround"],a:1},
    {q:"Which team pioneered the use of paddle shift gearboxes in F1 in 1989?",o:["Williams","McLaren","Ferrari","Benetton"],a:1},
    {q:"What is a 'T-wing' in F1 aerodynamics?",o:["A twin-element front wing","A small horizontal aerodynamic element above the engine","A triangular rear diffuser","A wing-shaped mirror housing"],a:1},
    {q:"In which year did F1 switch from V8 to V6 turbo hybrid engines?",o:["2012","2013","2014","2015"],a:2},
    {q:"What is the tyre supplier for Formula 1 as of 2024?",o:["Bridgestone","Michelin","Pirelli","Goodyear"],a:2},
    {q:"Which F1 team historically ran in British Racing Green?",o:["Cooper","Vanwall","BRM","All British teams"],a:3},
    {q:"What does 'overcut' mean in F1 strategy?",o:["Pitting before your rival","Staying out longer than a rival to gain track position after their stop","Overtaking by using DRS","Running wider tyres than your competitor"],a:1},
    {q:"What is the approximate 0–100 km/h acceleration time of a modern F1 car?",o:["1.5 seconds","2.5 seconds","3.5 seconds","4.0 seconds"],a:1},
    {q:"What is the name of the nose-mounted camera required on all F1 cars?",o:["Pitot camera","Onboard camera","FOM camera","Halo cam"],a:2},
    {q:"Which team introduced the 'blown axle' concept to improve aerodynamics?",o:["Ferrari","Red Bull","Mercedes","McLaren"],a:2},
    {q:"What is the minimum tyre pressure mandated by the FIA in modern F1?",o:["It varies per race and compound","Always 21 psi","Always 25 psi","Always 18 psi"],a:0},
    {q:"Which constructor is associated with the iconic 'Gorilla' car – the Ferrari 312T?",o:["McLaren","Ferrari","Brabham","Tyrrell"],a:1},
    {q:"What does 'underfloor aerodynamics' refer to in F1?",o:["Cooling vents under the car","Downforce generated beneath the car floor","The floor-mounted cameras","Weight distribution via the plank"],a:1},
    {q:"In what year was the 'ground effect' ban introduced in F1?",o:["1979","1983","1987","1994"],a:1},
    {q:"What is the purpose of the rear diffuser on an F1 car?",o:["Generate top speed","Expand airflow under the car to create downforce","Cool the engine","Stabilise the car in crosswinds"],a:1},
    {q:"How many pit stops are required in an F1 race?",o:["None – it is optional","At least one mandatory compound change","Exactly two","Exactly three"],a:1},
    {q:"What is the carbon structure that forms the core of an F1 car called?",o:["Chassis","Monocoque","Tub","All of the above"],a:3},
    {q:"Which team ran the iconic red and white Marlboro livery for the longest period?",o:["McLaren","Ferrari","Lotus","BRM"],a:1},
    {q:"What is 'snap oversteer' in F1?",o:["Gradual rear slide","Sudden loss of rear grip","A controlled drift","A braking error"],a:1},
    {q:"What is the purpose of the monkey seat wing on an F1 car?",o:["Driver visibility","Improving exhaust airflow into the diffuser","Mounting the rear camera","Structural support for the rear wing"],a:1},
    {q:"Which F1 team introduced the concept of the 'twin chassis' in 1981 before it was banned?",o:["Lotus","Brabham","Williams","McLaren"],a:0},
    {q:"What is the minimum width of an F1 tyre?",o:["It varies by compound","305 mm rear, 245 mm front","270 mm all round","255 mm all round"],a:1},
    {q:"What is 'dirtier air' and how does it affect following cars?",o:["Engine oil leaks on track","Turbulent aerodynamic wake making it harder to follow","Excessive tyre marbles off the racing line","Exhaust fumes affecting the driver"],a:1},
    {q:"Which F1 team has its headquarters in Brackley, UK?",o:["Red Bull","McLaren","Mercedes","Williams"],a:2},
    {q:"What is the 'S-duct' aerodynamic device on an F1 car?",o:["A duct that routes air from under the nose to the top","A side-pod cooling duct","An exhaust channel","A gearbox cooling system"],a:0},
  ],
  drivers: [
    {q:"Who holds the record for the most Formula 1 World Championship titles?",o:["Ayrton Senna","Alain Prost","Michael Schumacher","Lewis Hamilton"],a:3},
    {q:"Which driver won his first F1 championship with Benetton in 1994?",o:["Damon Hill","Michael Schumacher","David Coulthard","Mika Häkkinen"],a:1},
    {q:"Which driver is known by the nickname 'The Flying Finn'?",o:["Kimi Räikkönen","Mika Häkkinen","Valtteri Bottas","Heikki Kovalainen"],a:1},
    {q:"How many race wins does Lewis Hamilton hold (as of end of 2023)?",o:["91","100","103","98"],a:2},
    {q:"Which driver won the 2021 Formula 1 World Championship?",o:["Lewis Hamilton","Valtteri Bottas","Max Verstappen","Sergio Pérez"],a:2},
    {q:"Ayrton Senna drove for which team when he died in 1994?",o:["McLaren","Ferrari","Williams","Lotus"],a:2},
    {q:"Which driver won three consecutive titles from 2010 to 2013?",o:["Lewis Hamilton","Nico Rosberg","Fernando Alonso","Sebastian Vettel"],a:3},
    {q:"Who was the youngest F1 World Champion at the time of their first title?",o:["Lewis Hamilton","Fernando Alonso","Sebastian Vettel","Max Verstappen"],a:2},
    {q:"Which nationality is Fernando Alonso?",o:["Italian","French","Spanish","Portuguese"],a:2},
    {q:"Who won the inaugural Formula 1 World Championship in 1950?",o:["Alberto Ascari","Juan Manuel Fangio","Giuseppe Farina","Luigi Fagioli"],a:2},
    {q:"Which driver is known as 'The Iceman'?",o:["Mika Häkkinen","Kimi Räikkönen","Valtteri Bottas","Nico Rosberg"],a:1},
    {q:"Lewis Hamilton won his first World Championship driving for which team?",o:["Mercedes","Ferrari","McLaren","Renault"],a:2},
    {q:"Which driver won the 2016 Formula 1 World Championship?",o:["Lewis Hamilton","Sebastian Vettel","Nico Rosberg","Kimi Räikkönen"],a:2},
    {q:"How many championships did Juan Manuel Fangio win?",o:["3","4","5","6"],a:2},
    {q:"Which British driver won the 1976 World Championship despite a near-fatal crash?",o:["James Hunt","Jody Scheckter","John Surtees","Mike Hawthorn"],a:0},
    {q:"Who did Nico Rosberg beat to win the 2016 championship?",o:["Sebastian Vettel","Kimi Räikkönen","Lewis Hamilton","Daniel Ricciardo"],a:2},
    {q:"Which driver holds the record for most pole positions?",o:["Michael Schumacher","Ayrton Senna","Lewis Hamilton","Sebastian Vettel"],a:2},
    {q:"Michael Schumacher won five consecutive championships with which team?",o:["Benetton","McLaren","Williams","Ferrari"],a:3},
    {q:"Which driver won back-to-back titles in 2005 and 2006?",o:["Michael Schumacher","Kimi Räikkönen","Fernando Alonso","Jenson Button"],a:2},
    {q:"What nationality is Max Verstappen?",o:["Belgian","German","Dutch","Austrian"],a:2},
    {q:"Which driver scored a famous win at the 2008 British Grand Prix in wet conditions?",o:["Lewis Hamilton","Kimi Räikkönen","Felipe Massa","Heikki Kovalainen"],a:0},
    {q:"Who was Ayrton Senna's fiercest rival throughout the late 1980s?",o:["Nigel Mansell","Nelson Piquet","Alain Prost","Gerhard Berger"],a:2},
    {q:"Which driver completed the 2009 season and championship with Brawn GP?",o:["Rubens Barrichello","Jenson Button","Ross Brawn","Nico Rosberg"],a:1},
    {q:"Which driver is known for crying on the podium after wins early in his career?",o:["Sebastian Vettel","Mark Webber","Fernando Alonso","Romain Grosjean"],a:0},
    {q:"Who holds the record for most fastest laps in F1 history?",o:["Michael Schumacher","Lewis Hamilton","Sebastian Vettel","Kimi Räikkönen"],a:1},
    {q:"Which driver made his F1 debut for Mercedes in 2010 after a long absence?",o:["Nico Rosberg","Michael Schumacher","Rubens Barrichello","Nick Heidfeld"],a:1},
    {q:"Nigel Mansell won the 1992 title by how many points?",o:["52","56","58","62"],a:2},
    {q:"Who was the first driver to win an F1 race for McLaren?",o:["Emerson Fittipaldi","James Hunt","Denny Hulme","Bruce McLaren"],a:2},
    {q:"Which driver controversially collided with Damon Hill in the 1994 finale to secure the championship?",o:["David Coulthard","Mika Häkkinen","Michael Schumacher","Eddie Irvine"],a:2},
    {q:"Damon Hill drives for which team when he won the 1996 championship?",o:["Benetton","Ferrari","Williams","McLaren"],a:2},
    {q:"Who was the last driver before Verstappen to win three consecutive championships?",o:["Ayrton Senna","Lewis Hamilton","Sebastian Vettel","Michael Schumacher"],a:2},
    {q:"Which Australian driver was known for his spectacular overtaking and celebrated with 'the shoey'?",o:["Mark Webber","David Coulthard","Daniel Ricciardo","Oscar Piastri"],a:2},
    {q:"Who became the first American to win the F1 World Championship?",o:["Phil Hill","Mario Andretti","Dan Gurney","Richie Ginther"],a:1},
    {q:"Which driver is nicknamed 'Super Max'?",o:["Max Chilton","Max Verstappen","Max Biaggi","Maximilian Günther"],a:1},
    {q:"Which driver sadly died after an accident at the 1970 Dutch Grand Prix?",o:["Jim Clark","Jochen Rindt","François Cevert","Roger Williamson"],a:1},
    {q:"Jochen Rindt is the only posthumous F1 World Champion — which year?",o:["1968","1970","1972","1974"],a:1},
    {q:"Which driver won the 2008 championship by a single point on the last corner of the last race?",o:["Felipe Massa","Kimi Räikkönen","Lewis Hamilton","Robert Kubica"],a:2},
    {q:"Which driver famously said 'I am not designed to finish second or third. I race to win.'?",o:["Michael Schumacher","Ayrton Senna","Alain Prost","Niki Lauda"],a:1},
    {q:"Who drove for seven different F1 teams during his career — a record?",o:["Rubens Barrichello","Michael Schumacher","Jarno Trulli","Giancarlo Fisichella"],a:0},
    {q:"Which driver has the most Grand Prix starts in F1 history (as of end of 2023)?",o:["Michael Schumacher","Rubens Barrichello","Fernando Alonso","Kimi Räikkönen"],a:3},
    {q:"Carlos Sainz Jr's father was a famous champion in which sport?",o:["Motorcycle racing","Rally driving","Le Mans","IndyCar"],a:1},
    {q:"Which two drivers famously collided at Spa in 2021 during the Belgian Grand Prix?",o:["Hamilton and Verstappen","Leclerc and Verstappen","Hamilton and Alonso","Bottas and Verstappen"],a:1},
    {q:"Who is the youngest driver to start an F1 race?",o:["Max Verstappen","Lance Stroll","Jaime Alguersuari","Lando Norris"],a:0},
    {q:"Which driver won the 2007 championship in his debut season?",o:["Lewis Hamilton","Robert Kubica","Heikki Kovalainen","Nico Rosberg"],a:0},
    {q:"What is Lando Norris's nationality?",o:["Australian","Canadian","British","Irish"],a:2},
    {q:"Which driver is famous for the phrase 'Leave me alone, I know what I'm doing'?",o:["Sebastian Vettel","Fernando Alonso","Kimi Räikkönen","Romain Grosjean"],a:2},
    {q:"Who was Ferrari's lead driver alongside Charles Leclerc in 2023?",o:["Sebastian Vettel","Carlos Sainz","Antonio Giovinazzi","Mick Schumacher"],a:1},
    {q:"Which driver survived a horrifying crash at the 2020 Bahrain Grand Prix?",o:["Kevin Magnussen","Romain Grosjean","Antonio Giovinazzi","George Russell"],a:1},
    {q:"How old was Max Verstappen when he made his F1 debut in 2015?",o:["16","17","18","19"],a:1},
    {q:"Which driver won the first ever night race in Singapore in 2008?",o:["Lewis Hamilton","Kimi Räikkönen","Fernando Alonso","Felipe Massa"],a:2},
    {q:"Who partnered Lewis Hamilton at McLaren in 2007?",o:["Kimi Räikkönen","Fernando Alonso","Jenson Button","Heikki Kovalainen"],a:1},
    {q:"Which driver won the most races in a single season before Verstappen's 15 in 2023?",o:["Michael Schumacher 2004 (13)","Lewis Hamilton 2014 (11)","Sebastian Vettel 2013 (13)","Lewis Hamilton 2019 (11)"],a:2},
    {q:"Who holds the record for most podiums in F1 history?",o:["Michael Schumacher","Sebastian Vettel","Lewis Hamilton","Alain Prost"],a:2},
    {q:"Which Austrian driver won two championships in 1975 and 1977?",o:["Jochen Rindt","Gerhard Berger","Niki Lauda","Karl Wendlinger"],a:2},
    {q:"Which driver is nicknamed 'Il Professore'?",o:["Andrea de Cesaris","Alain Prost","Michele Alboreto","Riccardo Patrese"],a:1},
    {q:"Who was Sergio Pérez driving for when he won his first F1 race in 2012?",o:["Red Bull","Force India","Sauber","McLaren"],a:3},
    {q:"Which driver holds the record for most wins at the Monaco Grand Prix?",o:["Michael Schumacher","Graham Hill","Ayrton Senna","Lewis Hamilton"],a:2},
    {q:"What is Charles Leclerc's home country?",o:["France","Italy","Belgium","Monaco"],a:3},
    {q:"Which driver is known for making a dramatic return to F1 in 2021 after 10 years away?",o:["Jenson Button","Nico Rosberg","Fernando Alonso","Mark Webber"],a:2},
    {q:"Who scored Red Bull's first ever F1 win?",o:["Sebastian Vettel","Mark Webber","David Coulthard","Christian Klien"],a:1},
    {q:"Which driver's helmet is famously yellow with a distinctive design?",o:["Sebastian Vettel","Ayrton Senna","Lewis Hamilton","Jenson Button"],a:1},
    {q:"Which driver won the 1997 championship after Schumacher was disqualified?",o:["David Coulthard","Mika Häkkinen","Jacques Villeneuve","Heinz-Harald Frentzen"],a:2},
    {q:"Who was the first Black driver to compete in Formula 1?",o:["Lewis Hamilton","Willy T Ribbs","David Coulthard","Mike Beuttler"],a:1},
    {q:"Which driver holds the record for most consecutive races without finishing on the podium (by a champion)?",o:["Jenson Button","Nico Rosberg","Damon Hill","Keke Rosberg"],a:0},
    {q:"Who won the 2022 Formula 1 World Championship?",o:["Charles Leclerc","Sergio Pérez","Lewis Hamilton","Max Verstappen"],a:3},
    {q:"Which female driver has scored the most F1 championship points?",o:["Maria Teresa de Filippis","Lella Lombardi","Desire Wilson","Giovanna Amati"],a:1},
    {q:"Who was the first driver to win a race for Williams?",o:["Damon Hill","Alan Jones","Nelson Piquet","Nigel Mansell"],a:1},
    {q:"Which driver came second in the 2021 championship despite winning fewer races?",o:["Sergio Pérez","Valtteri Bottas","Charles Leclerc","Lewis Hamilton"],a:3},
    {q:"George Russell joined Mercedes from which team for 2022?",o:["Haas","Alfa Romeo","Williams","AlphaTauri"],a:2},
    {q:"Who was Alain Prost's teammate at McLaren in their famous rivalry years?",o:["Nigel Mansell","Ayrton Senna","Nelson Piquet","Gerhard Berger"],a:1},
    {q:"Which driver scored a famous win at Monaco in 1984 when the race was stopped in the rain while he was leading as a rookie?",o:["Alain Prost","Ayrton Senna","Nigel Mansell","Stefan Bellof"],a:1},
    {q:"Who is the only father and son duo to both win F1 World Championships?",o:["Jack and David Brabham","Graham and Damon Hill","Gilles and Jacques Villeneuve","Keke and Nico Rosberg"],a:1},
    {q:"Which driver's career was ended by a crash at the 1999 British Grand Prix?",o:["Rubens Barrichello","Michael Schumacher","Mika Häkkinen","Eddie Irvine"],a:1},
    {q:"Oscar Piastri drives for which team?",o:["Alpine","Haas","McLaren","Williams"],a:2},
    {q:"Which driver won the 2023 Las Vegas Grand Prix?",o:["Max Verstappen","Charles Leclerc","Carlos Sainz","Lewis Hamilton"],a:2},
    {q:"Who is the oldest driver to win an F1 Grand Prix?",o:["Jack Brabham","Rubens Barrichello","Luigi Fagioli","Nigel Mansell"],a:2},
    {q:"Which driver took pole for 65 Grands Prix — a record that stood for 26 years?",o:["Alain Prost","Michael Schumacher","Ayrton Senna","Nigel Mansell"],a:2},
    {q:"Lance Stroll's father Lawrence Stroll owns which F1 team?",o:["Williams","Haas","Aston Martin","Alpine"],a:2},
    {q:"Who holds the record for most wins at the Italian Grand Prix at Monza?",o:["Michael Schumacher","Lewis Hamilton","Ayrton Senna","Alberto Ascari"],a:1},
    {q:"Which driver controversially blocked Michael Schumacher at the 2006 Monaco Grand Prix qualifying?",o:["Kimi Räikkönen","Jenson Button","Fernando Alonso","Juan Pablo Montoya"],a:2},
    {q:"Who was the first driver to win back-to-back championships with different teams?",o:["Nico Rosberg","Fernando Alonso","Michael Schumacher","Ayrton Senna"],a:1},
    {q:"What is Sebastian Vettel's nationality?",o:["Austrian","Swiss","German","Dutch"],a:2},
    {q:"Which driver scored their first win at the 2023 Singapore Grand Prix?",o:["Lando Norris","Oscar Piastri","Carlos Sainz","George Russell"],a:2},
    {q:"Who was the first driver to win 10 championships in any form of motorsport?",o:["Michael Schumacher","Lewis Hamilton","Sébastien Loeb","Giacomo Agostini"],a:3},
    {q:"Which driver is famous for their celebration of punching the air out of the car on the cool down lap?",o:["Lewis Hamilton","Sebastian Vettel","Mark Webber","Jenson Button"],a:1},
    {q:"Who drove for Jordan, BAR, Renault, Honda, Brawn and Mercedes in his career?",o:["Rubens Barrichello","Jenson Button","Jarno Trulli","Nick Heidfeld"],a:1},
    {q:"Which driver was disqualified from the 1997 championship for deliberately crashing into Jacques Villeneuve?",o:["David Coulthard","Heinz-Harald Frentzen","Michael Schumacher","Eddie Irvine"],a:2},
    {q:"Who scored Williams' last race win to date at the 2012 Spanish Grand Prix?",o:["Nico Rosberg","Pastor Maldonado","Bruno Senna","Valtteri Bottas"],a:1},
    {q:"Which driver holds the record for most points scored in F1 history (as of end of 2023)?",o:["Sebastian Vettel","Michael Schumacher","Fernando Alonso","Lewis Hamilton"],a:3},
    {q:"Who was the test driver for Ferrari who subbed for Massa after his 2009 accident?",o:["Luca Badoer","Giancarlo Fisichella","Pedro de la Rosa","Michael Schumacher"],a:0},
    {q:"Which Finnish driver won two consecutive championships in 1998 and 1999?",o:["Kimi Räikkönen","Valtteri Bottas","Heikki Kovalainen","Mika Häkkinen"],a:3},
    {q:"Carlos Sainz Jr drives for which team in 2024?",o:["Ferrari","Williams","McLaren","Aston Martin"],a:0},
    {q:"Who became the first Emirati racing driver to score an F1 point?",o:["No driver has yet","Sergio Pérez","Daniil Kvyat","Saif Al Marzouqi"],a:0},
    {q:"Which driver's last race win was at the 2019 Abu Dhabi Grand Prix for Ferrari?",o:["Sebastian Vettel","Kimi Räikkönen","Charles Leclerc","Carlos Sainz"],a:0},
  ],
  circuits: [
    {q:"Which circuit is known as 'The Temple of Speed'?",o:["Silverstone","Spa-Francorchamps","Monza","Suzuka"],a:2},
    {q:"The Monaco Grand Prix is held on which type of circuit?",o:["Permanent circuit","Oval","Street circuit","Airport circuit"],a:2},
    {q:"Which circuit features the famous 'Eau Rouge' and 'Raidillon' corners?",o:["Nürburgring","Spa-Francorchamps","Monza","Hockenheim"],a:1},
    {q:"In which country is the Suzuka Circuit located?",o:["South Korea","China","Japan","Malaysia"],a:2},
    {q:"Which is the longest circuit on the current F1 calendar?",o:["Spa-Francorchamps","Suzuka","Baku","Jeddah"],a:0},
    {q:"What is the name of the famous corner at the end of Monza's long straight?",o:["Parabolica","Lesmo","Roggia","Ascari"],a:0},
    {q:"The Circuit de Catalunya is located near which city?",o:["Madrid","Valencia","Seville","Barcelona"],a:3},
    {q:"Which circuit hosted the first ever Formula 1 World Championship race in 1950?",o:["Monza","Monaco","Silverstone","Nürburgring"],a:2},
    {q:"The Baku City Circuit is located in which country?",o:["Russia","Turkey","Azerbaijan","Kazakhstan"],a:2},
    {q:"Which famous corner sequence at Silverstone was removed after 2009?",o:["Copse","Maggotts","Stowe","Bridge"],a:3},
    {q:"How many laps is the Monaco Grand Prix (approximately)?",o:["58","70","78","88"],a:2},
    {q:"Which circuit has the longest straight on the F1 calendar?",o:["Monza","Baku","Jeddah","DRS Zone at Bahrain"],a:1},
    {q:"The Hungaroring is located near which city?",o:["Vienna","Bratislava","Budapest","Prague"],a:2},
    {q:"Which country hosts the Interlagos circuit?",o:["Argentina","Mexico","Venezuela","Brazil"],a:3},
    {q:"Which iconic corner at Suzuka is a high-speed double-apex right-hander?",o:["Degner Curve","Spoon Curve","130R","Casio Triangle"],a:2},
    {q:"The Circuit of the Americas (COTA) is located in which US city?",o:["Dallas","Miami","Austin","Los Angeles"],a:2},
    {q:"Which circuit is known as the 'Paperclip' due to its shape?",o:["Hockenheim","Imola","Bahrain","Yas Marina"],a:3},
    {q:"How long is a lap of the Monaco Grand Prix circuit?",o:["2.9 km","3.3 km","3.7 km","4.2 km"],a:1},
    {q:"The Nürburgring's 'Nordschleife' layout is approximately how long?",o:["12 km","17 km","21 km","25 km"],a:2},
    {q:"Which circuit was nicknamed the 'Green Hell' by Jackie Stewart?",o:["Spa-Francorchamps","Nürburgring Nordschleife","Monza","Zandvoort"],a:1},
    {q:"The Jeddah Corniche Circuit is located in which country?",o:["UAE","Qatar","Bahrain","Saudi Arabia"],a:3},
    {q:"Which circuit held the European Grand Prix for several years in the 2000s?",o:["Hockenheim","Valencia Street Circuit","Zandvoort","Imola"],a:1},
    {q:"In which country is the Yas Marina Circuit located?",o:["Bahrain","Saudi Arabia","UAE","Qatar"],a:2},
    {q:"Which F1 circuit is the highest above sea level?",o:["COTA","Interlagos","Mexico City","Baku"],a:2},
    {q:"The Autodromo Nazionale Monza is in which Italian region?",o:["Tuscany","Lombardy","Sicily","Veneto"],a:1},
    {q:"Which circuit features the famous 'Wall of Champions'?",o:["Monaco","Silverstone","Circuit Gilles Villeneuve","Spa"],a:2},
    {q:"The Circuit Gilles Villeneuve is located in which city?",o:["Toronto","Quebec City","Montreal","Ottawa"],a:2},
    {q:"What is the name of the chicane at the end of Monza's main straight?",o:["Variante del Rettifilo","Ascari","Lesmo","Parabolica"],a:0},
    {q:"Which circuit has a unique figure-of-eight layout?",o:["Monza","Suzuka","Zandvoort","COTA"],a:1},
    {q:"The Bahrain International Circuit is located in which city?",o:["Riffa","Manama","Sakhir","Isa Town"],a:2},
    {q:"Which F1 circuit is located on an island?",o:["Monaco","Baku","Circuit Gilles Villeneuve","Yas Marina"],a:2},
    {q:"What is the name of the famous hairpin at the Monaco Grand Prix?",o:["Rascasse","Anthony Noghes","Loews (Grand Hotel)","Mirabeau"],a:2},
    {q:"In which year did Singapore first host a Formula 1 Grand Prix?",o:["2006","2007","2008","2009"],a:2},
    {q:"The Albert Park Circuit is located in which Australian city?",o:["Sydney","Brisbane","Perth","Melbourne"],a:3},
    {q:"Which corner at Silverstone is a flat-out high-speed right-hander through a banked curve?",o:["Chapel","Copse","Maggotts","Becketts"],a:1},
    {q:"How many corners does the Spa-Francorchamps circuit have?",o:["17","19","20","23"],a:1},
    {q:"Which circuit was added to the F1 calendar in 2022 and is set in the streets of Miami?",o:["Miami International Autodrome","Miami Grand Prix Circuit","Hard Rock Stadium Circuit","South Beach Circuit"],a:0},
    {q:"The Korean International Circuit hosted F1 from which years?",o:["2010–2013","2008–2012","2011–2014","2009–2013"],a:0},
    {q:"Which circuit has the most overtaking opportunities on the modern F1 calendar?",o:["Monza","Bahrain","Baku","Spa"],a:2},
    {q:"How long is the main straight at the Baku City Circuit?",o:["1.5 km","1.9 km","2.2 km","2.5 km"],a:2},
    {q:"Which iconic British circuit hosted the British Grand Prix from 1950 onwards?",o:["Brands Hatch","Donington Park","Silverstone","Aintree"],a:2},
    {q:"The Losail International Circuit in Qatar is primarily known as which type of circuit?",o:["Street circuit","Motorcycle racing circuit","Airport circuit","Permanent car circuit"],a:1},
    {q:"Which circuit is known for its dramatic elevation changes including a famous crest?",o:["Interlagos","Spa-Francorchamps","Suzuka","Nürburgring"],a:1},
    {q:"The Istanbul Park circuit returned to the F1 calendar in which year?",o:["2018","2019","2020","2021"],a:2},
    {q:"In which decade was the Monaco Grand Prix first held?",o:["1910s","1920s","1930s","1940s"],a:1},
    {q:"Which circuit features the 'Parabolica' corner, now renamed Curva Alboreto?",o:["Imola","Monza","Mugello","Fiorano"],a:1},
    {q:"The Red Bull Ring is located in which country?",o:["Germany","Switzerland","Austria","Czech Republic"],a:2},
    {q:"What is the name of the hairpin at the end of the pit straight at Monaco?",o:["Sainte Dévote","Loews","Rascasse","Portier"],a:1},
    {q:"Which F1 circuit is located in the Ardennes forest region?",o:["Hockenheim","Nürburgring","Spa-Francorchamps","Zandvoort"],a:2},
    {q:"The Autodromo Enzo e Dino Ferrari at Imola is in which Italian region?",o:["Tuscany","Emilia-Romagna","Lombardy","Lazio"],a:1},
    {q:"Which circuit hosted the final race of the 2021 championship between Hamilton and Verstappen?",o:["Saudi Arabia","Bahrain","Abu Dhabi","Qatar"],a:2},
    {q:"The Las Vegas Grand Prix returned to the F1 calendar in which year?",o:["2021","2022","2023","2024"],a:2},
    {q:"How many DRS zones does the Bahrain International Circuit typically have?",o:["1","2","3","4"],a:2},
    {q:"Which circuit famously has a section that runs through a tunnel?",o:["Baku","Valencia","Monaco","Bahrain"],a:2},
    {q:"The Zandvoort circuit is located in which country?",o:["Belgium","Germany","Netherlands","Denmark"],a:2},
    {q:"Which Japanese circuit hosted the F1 Japanese Grand Prix before Suzuka?",o:["Fuji Speedway","Okayama","Tsukuba","Twin Ring Motegi"],a:0},
    {q:"The Portimão circuit in Portugal is officially called what?",o:["Autodromo do Algarve","Circuito de Portimão","Algarve International Circuit","Circuit da Portugal"],a:2},
    {q:"Which corner at COTA is modelled after the famous Turn 8 at Istanbul Park?",o:["Turn 1","Turn 12","Turn 19","Turn 15"],a:1},
    {q:"How many corners does the Monaco Grand Prix circuit have?",o:["16","19","23","27"],a:1},
    {q:"Which circuit was specifically designed for the first ever night race in F1?",o:["Bahrain Inner Layout","Yas Marina","Marina Bay Street Circuit","Baku"],a:2},
    {q:"What is the name of the famous banked corner at Monza that is no longer used in F1?",o:["Parabolica","Curva Grande","The Banking","Ascari"],a:2},
    {q:"The Mugello circuit is owned by which F1 team?",o:["McLaren","Red Bull","Ferrari","Mercedes"],a:2},
    {q:"Which circuit returned to the F1 calendar in 2020 after a 61-year absence?",o:["Imola","Portimão","Istanbul","Mugello"],a:0},
    {q:"What is the length of one lap of the Spa-Francorchamps circuit?",o:["5.9 km","6.4 km","7.0 km","7.4 km"],a:3},
    {q:"Which city hosted the German Grand Prix alternately with Hockenheim for several years?",o:["Berlin","Munich","Cologne","Nürburgring"],a:3},
    {q:"The Marina Bay Street Circuit is most famous for being F1's first what?",o:["Twilight race","Night race","Reverse grid race","Street circuit"],a:1},
    {q:"Which circuit has the nickname 'The Jewel in the Crown of Formula 1'?",o:["Monaco","Spa","Suzuka","Silverstone"],a:0},
    {q:"At which circuit did Ayrton Senna lose his life in 1994?",o:["Monaco","Monza","Imola","Hockenheim"],a:2},
    {q:"How many laps make up the Brazilian Grand Prix at Interlagos?",o:["66","68","71","78"],a:1},
    {q:"The Bahrain outer oval layout was used for which special race?",o:["2020 Sakhir Grand Prix","2021 Bahrain Grand Prix","2019 Gulf Grand Prix","2020 Bahrain Grand Prix"],a:0},
    {q:"What is the name of the first corner at Circuit de Catalunya?",o:["Elf","Campsa","Repsol","Turn 1"],a:0},
    {q:"Which circuit features the famous 'Chapel' corner — a rapid left-right combination?",o:["Suzuka","Silverstone","Spa","COTA"],a:1},
    {q:"In what year did the Australian Grand Prix move from Adelaide to Melbourne?",o:["1994","1995","1996","1997"],a:2},
    {q:"Which circuit is nicknamed 'The Street Circuit in the Desert'?",o:["Bahrain","Jeddah","Abu Dhabi","Dubai"],a:1},
    {q:"The Circuit Paul Ricard is located in which French region?",o:["Normandy","Provence","Burgundy","Alsace"],a:1},
    {q:"Which European circuit was dropped from the F1 calendar after 2019 and returned in 2021?",o:["Hockenheim","Zandvoort","Nürburgring","Valencia"],a:1},
    {q:"Which circuit holds the record for the highest average lap speed in modern F1?",o:["Spa","Monza","Baku","Silverstone"],a:1},
    {q:"What unique feature does the Baku City Circuit have compared to most F1 tracks?",o:["It's fully underground","It goes through a UNESCO heritage site","It has no run-off areas","It is the only fully flat circuit"],a:1},
    {q:"Which city in the Middle East hosts the Qatar Grand Prix?",o:["Doha","Lusail","Al Wakrah","Al Khor"],a:1},
    {q:"How many corners does the Baku City Circuit have?",o:["18","20","23","28"],a:2},
    {q:"The Yas Marina Circuit was designed by which architect?",o:["Hermann Tilke","Jean Todt","Adrian Newey","Gordon Murray"],a:0},
    {q:"Which country hosted an F1 Grand Prix at the Buddh International Circuit?",o:["China","Malaysia","India","Indonesia"],a:2},
    {q:"The famous 'Becketts' complex of corners is at which circuit?",o:["Hockenheim","Silverstone","Nürburgring","Spa"],a:1},
    {q:"Which circuit has the shortest lap distance on the current F1 calendar?",o:["Monaco","Bahrain","Red Bull Ring","Hungaroring"],a:0},
    {q:"What is the official name of the circuit used for the Miami Grand Prix?",o:["Hard Rock Stadium Circuit","Miami Street Circuit","Miami International Autodrome","South Florida Circuit"],a:2},
    {q:"In which year did the Chinese Grand Prix first appear on the F1 calendar?",o:["2002","2003","2004","2005"],a:2},
    {q:"Which circuit featured a spectacular new layout for the 2023 season with a high-speed section?",o:["Spa","Zandvoort","Las Vegas","Bahrain"],a:2},
    {q:"The Autodromo José Carlos Pace at Interlagos is named after which driver?",o:["Rubens Barrichello","Nelson Piquet","Ayrton Senna","Carlos Pace"],a:3},
    {q:"Which F1 circuit is partly run on a regular public road?",o:["Baku","Monaco","Singapore","All of the above"],a:3},
    {q:"What is the record for most F1 races held at a single venue?",o:["Monaco (over 60)","Monza (over 70)","Silverstone (over 50)","Spa (over 55)"],a:1},
    {q:"The Hockenheimring underwent a major circuit redesign in which year?",o:["1998","2000","2002","2004"],a:2},
    {q:"Which corner at Suzuka is famous for being completely flat-out in qualifying trim?",o:["Spoon Curve","Degner Curve","130R","Casio Triangle"],a:2},
    {q:"The Kyalami Circuit in South Africa hosted its last F1 race in which year?",o:["1985","1992","1993","1999"],a:2},
  ],
  management: [
    {q:"Who is the CEO of Formula 1 Group (as of 2023)?",o:["Chase Carey","Stefano Domenicali","Ross Brawn","Bernie Ecclestone"],a:1},
    {q:"What does FIA stand for?",o:["Formula International Association","Fédération Internationale de l'Automobile","Federation of International Automobiles","Formula Internationale Administration"],a:1},
    {q:"Which company owns the commercial rights to Formula 1?",o:["FIA","Formula One Group (Liberty Media)","FOM","Ecclestone Group"],a:1},
    {q:"What does the black flag signal to a driver?",o:["Drive through penalty","Immediate disqualification – return to pit","Safety car deployed","Red flag – stop the race"],a:1},
    {q:"How many points does a driver receive for winning a race?",o:["10","20","25","30"],a:2},
    {q:"Who is the team principal of Red Bull Racing (as of 2023)?",o:["Helmut Marko","Adrian Newey","Christian Horner","Jonathan Wheatley"],a:2},
    {q:"What is the 'budget cap' in F1 designed to do?",o:["Limit driver salaries","Restrict team spending on car development","Control ticket prices","Limit the number of engineers"],a:1},
    {q:"How many constructors currently compete in Formula 1 (as of 2023)?",o:["8","9","10","12"],a:2},
    {q:"What colour flag is waved to indicate the end of a race?",o:["White","Yellow","Chequered","Blue"],a:2},
    {q:"What does a double yellow flag mean?",o:["Safety car imminent","Slow down, be prepared to stop, no overtaking","Debris on track","Rain incoming"],a:1},
    {q:"Who was the FIA President as of 2023?",o:["Jean Todt","Max Mosley","Mohammed Ben Sulayem","Graham Stoker"],a:2},
    {q:"What is the maximum number of cars each team can enter per race?",o:["1","2","3","4"],a:1},
    {q:"What does the Virtual Safety Car (VSC) require drivers to do?",o:["Pit immediately","Reduce speed to a defined delta and no overtaking","Stop on track","Follow the safety car"],a:1},
    {q:"In which year did Liberty Media acquire Formula 1 from CVC Capital Partners?",o:["2014","2015","2016","2017"],a:2},
    {q:"What does a drive-through penalty require a driver to do?",o:["Stop for 5 seconds in the pit box","Drive through the pit lane without stopping","Serve a 10-second time penalty","Return the position gained"],a:1},
    {q:"Who was the long-time CEO of Formula 1 before Liberty Media?",o:["Max Mosley","Ron Dennis","Bernie Ecclestone","Jean Todt"],a:2},
    {q:"What is the purpose of the parc fermé regulations?",o:["Store cars safely overnight","Prevent teams changing the car setup between qualifying and race","Check the cars for safety","Weigh the cars after the race"],a:1},
    {q:"How many points does a driver receive for fastest lap?",o:["0","1","2","3"],a:1},
    {q:"What is a 'sprint race' in Formula 1?",o:["A shortened qualifying session","A shorter race held on Saturday to determine Sunday grid","A timed lap challenge","A team relay race"],a:1},
    {q:"What does the blue flag signal to a driver?",o:["Rain approaching","A faster car is about to lap you — let it pass","Drive-through penalty served","Move to the pit lane"],a:1},
    {q:"Which team principal famously said 'We are racing' when asked about letting teammates race?",o:["Christian Horner","Toto Wolff","Mattia Binotto","Franz Tost"],a:1},
    {q:"What is the minimum number of pitstops required in a standard F1 race?",o:["0","1","2","3"],a:1},
    {q:"How many points separate 1st and 2nd place in the current points system?",o:["3","5","7","10"],a:1},
    {q:"Which team principal oversaw Ferrari's dominant years with Schumacher in the 2000s?",o:["Luca di Montezemolo","Jean Todt","Ross Brawn","Rory Byrne"],a:1},
    {q:"What is the role of the FIA stewards during a race?",o:["Managing pit lane logistics","Investigating and penalising rule infringements","Timing the race","Controlling the safety car"],a:1},
    {q:"What was the original points system when F1 began in 1950?",o:["10-6-4-3-2-1","9-6-4-3-2-1","8-6-4-3-2-1","10-8-6-4-2-1"],a:1},
    {q:"What is a 'formation lap' in F1?",o:["A practice lap at reduced speed","The lap drivers complete before lining up on the grid","A cool-down lap after the race","The out lap from the pit lane"],a:1},
    {q:"Who is responsible for designing the technical regulations in F1?",o:["FOM","The team principals","FIA Technical Department","Ross Brawn's team"],a:2},
    {q:"What is the 'Concorde Agreement' in F1?",o:["A commercial and governance agreement between teams, FIA and FOM","A technical regulation document","A safety protocol","An environmental charter"],a:0},
    {q:"When was the current 25-point system for race winners introduced?",o:["2008","2010","2012","2014"],a:1},
    {q:"What does a red flag during a race mean?",o:["Safety car deployed","Race suspended – all cars must stop","Fastest lap recorded","Emergency vehicle on track"],a:1},
    {q:"Which team principal engineered Brawn GP's championship in 2009?",o:["Nick Fry","Ross Brawn","Jenson Button","John Button"],a:1},
    {q:"How many races must a driver complete before an engine penalty takes effect?",o:["3","4","5","6"],a:1},
    {q:"What is 'undercut' in F1 pit stop strategy?",o:["Pitting later than a rival to gain an advantage","Pitting earlier than a rival to gain position through fresh tyre advantage","A tyre failure strategy","Letting a rival pit first"],a:1},
    {q:"Which rule was controversially applied at the 2021 Abu Dhabi Grand Prix finale?",o:["Safety car restart rules","Lapped car rules","Fastest lap rules","Parc fermé rules"],a:1},
    {q:"What is the role of Toto Wolff at Mercedes?",o:["Technical Director","Team Principal and CEO","Head of Strategy","Chief Designer"],a:1},
    {q:"How many constructors have won the F1 Constructors' Championship (as of end 2023)?",o:["10","12","15","17"],a:0},
    {q:"What does 'undercut' mean if it fails?",o:["The driver loses the race","The driver who pitted later comes out ahead due to tyre advantage","The car suffers a puncture","The strategy results in a penalty"],a:1},
    {q:"What is the purpose of the Haas team's collaboration with Ferrari?",o:["Sharing engines and some permitted components","Sharing car designs","Merging the teams","A driver exchange programme"],a:0},
    {q:"Which team was formerly known as Force India?",o:["AlphaTauri","Aston Martin","Alpine","Alfa Romeo"],a:1},
    {q:"What is the maximum time a pit stop can take before a team risks losing the undercut advantage?",o:["It depends on the circuit","Always under 3 seconds","Always under 4 seconds","Always under 2.5 seconds"],a:0},
    {q:"In F1 regulations, what is a 'listed part'?",o:["A component every team must make themselves","A part that can be purchased from suppliers","A part listed on the bill of materials","A part banned from the car"],a:0},
    {q:"Who appoints the FIA race director?",o:["Liberty Media","The team principals by vote","The FIA President","The FIA World Motor Sport Council"],a:3},
    {q:"What is the current cost cap limit for F1 teams (approximately, 2023)?",o:["$100 million","$135 million","$145 million","$200 million"],a:2},
    {q:"Which F1 team is associated with energy drink brand Red Bull?",o:["McLaren","Aston Martin","Red Bull Racing","AlphaTauri"],a:2},
    {q:"What does the white flag mean in F1?",o:["Last lap","Slow vehicle on track","Medical car deployed","Rain incoming"],a:1},
    {q:"Which regulation introduced in 2022 fundamentally changed car aerodynamics?",o:["Ground effect / 18-inch wheel regulations","Budget cap","Parc fermé extension","Sprint race format"],a:0},
    {q:"What is the penalty for a car being found underweight after a race?",o:["Fine only","Disqualification","10-second time penalty","Drive-through penalty"],a:1},
    {q:"Which team principal has won the most constructors' championships?",o:["Ron Dennis","Jean Todt","Toto Wolff","Christian Horner"],a:2},
    {q:"What is an 'overcut' strategy in F1?",o:["Pitting before your rival","Staying out longer than a rival to benefit from track position after their stop","A two-stop strategy","Covering a rival's pitstop"],a:1},
    {q:"In what year was the constructors' championship first awarded?",o:["1950","1956","1958","1960"],a:2},
    {q:"What is the purpose of FP1, FP2 and FP3 sessions?",o:["Race simulations","Free practice to set up the car and gather data","Mandatory tyre tests","Qualifier warm-ups"],a:1},
    {q:"Which team owns AlphaTauri (now VCARB)?",o:["McLaren","Renault","Red Bull","Mercedes"],a:2},
    {q:"What does 'the undercut worked' mean in F1 commentary?",o:["The driver on fresh tyres came out ahead of a rival after their pitstop","The car suffered a tyre failure","The team made the wrong call","The driver was penalised"],a:0},
    {q:"How many laps does a safety car period typically neutralise?",o:["Always exactly 3","Always exactly 5","It varies","Always exactly 2"],a:2},
    {q:"Who was Michael Schumacher's technical director at Ferrari during his championship years?",o:["Adrian Newey","Ross Brawn","Rory Byrne","Paolo Martinelli"],a:1},
    {q:"What is the 'token system' that was briefly used in F1?",o:["A limited number of development upgrades teams could make","A bonus point system","A budget allocation system","A driver transfer system"],a:0},
    {q:"Which rule change in 2010 banned refuelling during races?",o:["It was banned from 2008","FIA Sporting Regulations change 2010","FIA Technical Regulations 2009","Concorde Agreement 2009"],a:1},
    {q:"What is the official name for the F1 governing body's court that handles appeals?",o:["International Court of Appeal","FIA Senate","World Motor Sport Council","FIA Tribunal"],a:0},
    {q:"What does 'DQ' mean in F1 results?",o:["Did not qualify","Disqualified","Did not qualify but started","Dropped from qualifying"],a:1},
    {q:"How many sprint races were on the 2023 F1 calendar?",o:["4","5","6","8"],a:2},
    {q:"What does 'DNF' mean in F1?",o:["Did Not Finish","Did Not Fuel","Did Not Follow","Did Not Function"],a:0},
    {q:"Who owns the Aston Martin F1 team?",o:["Aston Martin plc","Lawrence Stroll","Mercedes-Benz","Ford"],a:1},
    {q:"What is the 'parc fermé' in qualifying?",o:["The area where media can access the cars","The period and area where no car changes are permitted after Q3","The weighing station","The driver briefing room"],a:1},
    {q:"Which regulation limits how much aerodynamic testing F1 teams can do in wind tunnels?",o:["The Aerodynamic Testing Restriction (ATR)","Budget cap","Concorde Agreement","FIA Wind Tunnel Protocol"],a:0},
    {q:"What is the purpose of mandatory tyre compounds in F1?",o:["To ensure all teams use the same strategy","To use at least two different compounds per race for strategic variety","To reduce tyre costs","To improve safety"],a:1},
    {q:"Which F1 team was previously known as Toleman?",o:["Lotus","Jordan","Benetton","BAR"],a:2},
    {q:"What does 'the wall' refer to in F1 team management?",o:["The pit wall where the team strategists and principal operate","The barriers around the circuit","The garage wall display screens","The contractual boundaries of the Concorde Agreement"],a:0},
    {q:"Who was the FIA President who oversaw the sport through the Schumacher era?",o:["Jean Todt","Max Mosley","Mohammed Ben Sulayem","Graham Stoker"],a:1},
    {q:"What is 'free practice' used for in F1 race weekends?",o:["It's optional practice sessions for setup and data gathering","It's a mandatory qualifying pre-session","It sets the race grid","It determines Q1 seeding"],a:0},
    {q:"The FIA imposes what penalty for a car failing post-race scrutineering?",o:["Fine only","Disqualification from the race","10-place grid drop at the next race","Time penalty"],a:1},
    {q:"Which team rebranded from Renault to Alpine in 2021?",o:["Lotus","Alpine F1 Team (formerly Renault)","Force India","HRT"],a:1},
    {q:"What does 'VSC' stand for in F1?",o:["Variable Speed Caution","Virtual Safety Car","Variable Speed Control","Verified Safety Condition"],a:1},
    {q:"Who was the race director controversially replaced after the 2021 season?",o:["Herbie Blash","Charlie Whiting","Michael Masi","Eduardo Freitas"],a:2},
    {q:"Which team is nicknamed 'The Silver Arrows'?",o:["McLaren","Williams","Mercedes","Aston Martin"],a:2},
    {q:"What is the 'Piranha Club' in F1?",o:["The FIA stewards","The team principals collectively","A fan club","A sponsor group"],a:1},
    {q:"What is the minimum number of laps that must be completed for an F1 race to be counted as a full race?",o:["25%","50%","75%","90%"],a:1},
    {q:"What does 'DNQ' mean in F1?",o:["Did Not Qualify","Did Not Queue","Did Not Complete Qualifying","Did Not Race"],a:0},
    {q:"Which F1 team has its base in Woking, Surrey?",o:["Williams","Aston Martin","McLaren","Mercedes"],a:2},
    {q:"What is the 'F1 Commission' responsible for?",o:["Approving regulation changes","Managing race calendars","Both approving regulations and managing commercial matters","Overseeing driver licensing"],a:2},
    {q:"How many points are awarded for second place in a standard F1 race?",o:["15","16","18","20"],a:2},
    {q:"What is an F1 'protest'?",o:["A public statement from a team","A formal objection submitted to stewards after a race","A driver refusing team orders","A team withdrawing from a race"],a:1},
    {q:"In which year did Bernie Ecclestone lose control of Formula 1?",o:["2014","2015","2016","2017"],a:2},
    {q:"What does 'sporting regulations' govern in F1?",o:["Car design and specifications","Race procedures, penalties and conduct","Commercial arrangements","Team staff numbers"],a:1},
    {q:"Which F1 team was formerly known as Jaguar Racing?",o:["Aston Martin","Red Bull","Force India","Haas"],a:1},
    {q:"What is the 'three-second rule' in F1 pitstops?",o:["Teams are penalised if a stop takes over 3 seconds","A car must wait 3 seconds before rejoining","There is no official 3-second rule","It refers to the gap behind the safety car"],a:2},
    {q:"Which team famously used 'team orders' to allow Michael Schumacher to win at Austria 2002?",o:["McLaren","Ferrari","Williams","Renault"],a:1},
    {q:"In what year was team orders explicitly banned (before later being reintroduced)?",o:["2000","2002","2003","2004"],a:2},
    {q:"What is a 'constructor' in F1 defined as?",o:["Any company supplying engines","An entity that builds and enters its own chassis","Any company supplying aerodynamic parts","A company that owns a team"],a:1},
    {q:"What does 'safety car restart' procedure require of drivers?",o:["Free restart from any position","Maintain position behind the safety car until the line","Sprint to the first corner","Follow delta lap times"],a:1},
    {q:"Which team is associated with the 'Prancing Horse' emblem?",o:["Maserati","Alfa Romeo","Ferrari","Lancia"],a:2},
    {q:"What is the maximum number of engines a driver can use in a season without penalty?",o:["2","3","4","Unlimited"],a:1},
    {q:"Who is responsible for the safety car deployment during a race?",o:["Team principals","FIA race director","FOM CEO","Circuit management"],a:1},
    {q:"What major change did F1 introduce in 2022 regarding car design philosophy?",o:["Return to V10 engines","18-inch wheels and ground effect aerodynamics","Narrower chassis","Open cockpit ban"],a:1},
    {q:"What is 'tyre management' in F1 strategy?",o:["Choosing which compound to start on","Managing tyre wear to optimise pace and longevity","Deciding when to pit","Monitoring tyre pressures"],a:1},
    {q:"Who is Adrian Newey and which team is he most associated with?",o:["Team principal of Mercedes","Chief Technical Officer of Red Bull","Race director of FIA","CEO of McLaren"],a:1},
    {q:"Which F1 team is based in Enstone, Oxfordshire?",o:["Red Bull","Alpine","Williams","McLaren"],a:1},
    {q:"What is the 'F1 paddock'?",o:["The area behind the garages where team transporters, motorhomes and VIP access are located","The pit lane","The race control area","The grid area"],a:0},
  ]
};

const RANKS = [
  { label: "Rookie",     max: 0.40, color: "#888780", bg: "#2C2C2A", order: 1 },
  { label: "Strategist", max: 0.70, color: "#EF9F27", bg: "#412402", order: 2 },
  { label: "Champion",   max: 0.90, color: "#5DCAA5", bg: "#04342C", order: 3 },
  { label: "Legend",     max: 1.00, color: "#E24B4A", bg: "#501313", order: 4 },
];

function getRank(score, total) {
  const pct = score / total;
  const r = RANKS.find(r => pct <= r.max) || RANKS[3];
  const descs = { Rookie: "Keep studying the grid!", Strategist: "Solid race pace.", Champion: "Podium material!", Legend: "You belong on the grid." };
  return { ...r, desc: descs[r.label] };
}

function pickQuestions(catId, n = 8) {
  const pool = [...ALL_QUESTIONS[catId]];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

const CATEGORIES = [
  { id: "cars",       icon: "🏎",  label: "F1 Cars",       sub: "Engines, tech & machinery" },
  { id: "drivers",    icon: "🪖",  label: "F1 Drivers",    sub: "Icons, records & rivalries" },
  { id: "circuits",   icon: "🗺",  label: "F1 Circuits",   sub: "Tracks, venues & races" },
  { id: "management", icon: "📋", label: "F1 Management", sub: "Teams, strategy & politics" },
];

const STORAGE_KEY = "f1quiz-leaderboard-v3";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  .app{min-height:100vh;background:#0a0a0a;color:#f0f0f0;font-family:Inter,var(--font-sans),sans-serif;display:flex;align-items:flex-start;justify-content:center;padding:1.5rem 1rem 3rem;}
  .shell{width:100%;max-width:480px;}
  .logo{font-size:12px;font-weight:700;letter-spacing:.18em;color:#E24B4A;text-transform:uppercase;margin-bottom:2rem;}
  .home-title{font-size:34px;font-weight:700;line-height:1.15;color:#f0f0f0;margin-bottom:.5rem;}
  .home-title span{color:#E24B4A;}
  .home-sub{font-size:14px;color:#888780;line-height:1.6;margin-bottom:1.5rem;}
  .tab-row{display:flex;gap:6px;margin-bottom:1.75rem;background:#141414;border:0.5px solid #2C2C2A;border-radius:10px;padding:4px;}
  .tab{flex:1;padding:9px;border:none;background:transparent;color:#888780;font-size:13px;font-weight:600;border-radius:7px;cursor:pointer;font-family:inherit;transition:all .15s;text-transform:uppercase;letter-spacing:.06em;}
  .tab.active{background:#E24B4A;color:#fff;}
  .category-grid{display:flex;flex-direction:column;gap:10px;margin-bottom:1.75rem;}
  .cat-btn{width:100%;display:flex;align-items:center;gap:16px;padding:18px 20px;background:#141414;border:1.5px solid #2C2C2A;border-radius:14px;cursor:pointer;text-align:left;transition:border-color .15s,background .15s,transform .1s;font-family:inherit;color:#f0f0f0;}
  .cat-btn:hover{border-color:#E24B4A;background:#1a1010;}
  .cat-btn:active{transform:scale(.99);}
  .cat-btn.selected{border-color:#E24B4A;background:#1f0d0d;}
  .cat-icon{font-size:24px;min-width:32px;text-align:center;}
  .cat-info{flex:1;}
  .cat-label{font-size:16px;font-weight:600;color:#f0f0f0;display:block;margin-bottom:2px;}
  .cat-sub{font-size:12px;color:#888780;}
  .cat-arrow{font-size:16px;color:#E24B4A;opacity:0;transition:opacity .15s;}
  .cat-btn:hover .cat-arrow,.cat-btn.selected .cat-arrow{opacity:1;}
  .username-row{margin-bottom:1.5rem;}
  .username-label{font-size:12px;font-weight:700;letter-spacing:.1em;color:#888780;text-transform:uppercase;margin-bottom:8px;display:block;}
  .username-input{width:100%;padding:14px 16px;background:#141414;border:1.5px solid #2C2C2A;border-radius:12px;color:#f0f0f0;font-size:15px;font-family:inherit;outline:none;transition:border-color .15s;}
  .username-input:focus{border-color:#E24B4A;}
  .username-input::placeholder{color:#444;}
  .btn-start{width:100%;padding:18px;background:#E24B4A;color:#fff;border:none;border-radius:12px;font-size:17px;font-weight:700;letter-spacing:.04em;cursor:pointer;text-transform:uppercase;transition:background .15s,transform .1s;font-family:inherit;}
  .btn-start:hover{background:#c73c3b;}
  .btn-start:active{transform:scale(.98);}
  .btn-start:disabled{background:#2C2C2A;color:#555;cursor:not-allowed;transform:none;}
  .progress-row{display:flex;align-items:center;gap:12px;margin-bottom:1.5rem;}
  .q-counter{font-size:12px;font-weight:700;letter-spacing:.1em;color:#E24B4A;text-transform:uppercase;white-space:nowrap;}
  .prog-track{flex:1;height:3px;background:#2C2C2A;border-radius:2px;overflow:hidden;}
  .prog-fill{height:100%;background:#E24B4A;border-radius:2px;transition:width .4s ease;}
  .score-badge{font-size:12px;font-weight:700;color:#888780;white-space:nowrap;}
  .cat-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:#1f0d0d;border:0.5px solid #E24B4A33;border-radius:99px;font-size:12px;color:#E24B4A;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-bottom:1.25rem;}
  .question-card{background:#141414;border:0.5px solid #2C2C2A;border-radius:16px;padding:1.5rem;margin-bottom:1rem;}
  .question-text{font-size:18px;font-weight:600;line-height:1.5;color:#f0f0f0;}
  .options{display:flex;flex-direction:column;gap:10px;}
  .opt-btn{width:100%;padding:18px 20px;border-radius:12px;border:1.5px solid #2C2C2A;background:#141414;color:#f0f0f0;font-size:16px;font-weight:500;text-align:left;cursor:pointer;transition:border-color .15s,background .15s,transform .1s;line-height:1.4;font-family:inherit;}
  .opt-btn:hover:not(:disabled){border-color:#888780;background:#1e1e1e;}
  .opt-btn:active:not(:disabled){transform:scale(.99);}
  .opt-btn:disabled{cursor:default;}
  .opt-btn.correct{border-color:#1D9E75;background:#04342C;color:#9FE1CB;}
  .opt-btn.wrong{border-color:#D85A30;background:#2a1208;color:#F5C4B3;}
  .opt-btn.dimmed{opacity:.35;}
  .next-row{margin-top:1.25rem;}
  .btn-next{width:100%;padding:16px;background:#f0f0f0;color:#0a0a0a;border:none;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;letter-spacing:.03em;text-transform:uppercase;transition:background .15s,transform .1s;font-family:inherit;}
  .btn-next:hover{background:#d0d0d0;}
  .btn-next:active{transform:scale(.98);}
  .results-header{text-align:center;margin-bottom:2rem;}
  .rank-pill{display:inline-block;padding:6px 18px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:1rem;}
  .big-score{font-size:64px;font-weight:700;line-height:1;}
  .score-denom{font-size:20px;color:#888780;font-weight:500;}
  .rank-label{font-size:28px;font-weight:700;margin:.5rem 0 .25rem;}
  .rank-desc{font-size:14px;color:#888780;}
  .saved-note{font-size:13px;color:#1D9E75;margin-top:8px;}
  .no-save-note{font-size:12px;color:#888780;margin-top:6px;}
  .divider{height:.5px;background:#2C2C2A;margin:1.5rem 0;}
  .review-list{display:flex;flex-direction:column;gap:10px;margin-bottom:1.5rem;}
  .review-item{display:flex;gap:12px;align-items:flex-start;background:#141414;border:0.5px solid #2C2C2A;border-radius:10px;padding:12px 14px;}
  .ri-icon{font-size:14px;font-weight:700;margin-top:1px;min-width:16px;}
  .ri-icon.ok{color:#1D9E75;}
  .ri-icon.bad{color:#D85A30;}
  .ri-q{font-size:13px;color:#f0f0f0;line-height:1.4;margin-bottom:2px;}
  .ri-ans{font-size:12px;color:#888780;}
  .results-actions{display:flex;flex-direction:column;gap:10px;}
  .btn-ghost{width:100%;padding:16px;background:transparent;color:#888780;border:1.5px solid #2C2C2A;border-radius:12px;font-size:15px;font-weight:600;cursor:pointer;text-transform:uppercase;letter-spacing:.04em;transition:border-color .15s,color .15s;font-family:inherit;}
  .btn-ghost:hover{border-color:#888780;color:#f0f0f0;}
  .lb-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem;}
  .lb-title{font-size:22px;font-weight:700;color:#f0f0f0;}
  .lb-empty{text-align:center;padding:3rem 0;color:#444;font-size:14px;}
  .lb-filter{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:1.25rem;}
  .filter-btn{padding:6px 12px;border:0.5px solid #2C2C2A;border-radius:99px;background:transparent;color:#888780;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;text-transform:uppercase;letter-spacing:.06em;transition:all .15s;}
  .filter-btn.active{border-color:#E24B4A;color:#E24B4A;background:#1f0d0d;}
  .lb-table{width:100%;border-collapse:collapse;}
  .lb-table th{font-size:11px;font-weight:700;letter-spacing:.1em;color:#444;text-transform:uppercase;padding:0 8px 10px;text-align:left;}
  .lb-table th:last-child{text-align:right;}
  .lb-row{border-top:0.5px solid #1a1a1a;}
  .lb-row td{padding:12px 8px;font-size:14px;vertical-align:middle;}
  .pos{font-size:13px;font-weight:700;color:#444;}
  .pos.top{color:#E24B4A;}
  .lb-name{font-weight:600;color:#f0f0f0;}
  .lb-cat{font-size:11px;color:#888780;margin-top:2px;}
  .lb-rank-pill{display:inline-block;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}
  .lb-score{text-align:right;font-weight:700;color:#f0f0f0;white-space:nowrap;}
  .lb-pct{font-size:11px;color:#888780;margin-top:1px;text-align:right;}
`;

export default function F1Quiz() {
  const [tab, setTab] = useState("play");
  const [screen, setScreen] = useState("home");
  const [activeCat, setActiveCat] = useState(null);
  const [username, setUsername] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [lbFilter, setLbFilter] = useState("all");
  const [finalScore, setFinalScore] = useState(null);
  const [scoreSaved, setScoreSaved] = useState(false);

  useEffect(() => { loadLeaderboard(); }, []);

  async function loadLeaderboard() {
    try {
      const res = await window.storage.get(STORAGE_KEY, true);
      if (res && res.value) setLeaderboard(JSON.parse(res.value));
    } catch { setLeaderboard([]); }
  }

  async function saveScore(name, catId, score, total) {
    try {
      let board = [];
      try {
        const res = await window.storage.get(STORAGE_KEY, true);
        if (res && res.value) board = JSON.parse(res.value);
      } catch { board = []; }
      const rank = getRank(score, total);
      const pct = Math.round((score / total) * 100);
      const entry = { name, catId, score, total, pct, rank: rank.label, rankOrder: rank.order, ts: Date.now() };
      const idx = board.findIndex(e => e.name.toLowerCase() === name.toLowerCase() && e.catId === catId);
      if (idx !== -1) { if (pct >= board[idx].pct) board[idx] = entry; }
      else board.push(entry);
      board.sort((a, b) => b.pct - a.pct || b.rankOrder - a.rankOrder);
      await window.storage.set(STORAGE_KEY, JSON.stringify(board), true);
      setLeaderboard(board);
      setScoreSaved(true);
    } catch (e) { console.error("Save failed", e); }
  }

  function startQuiz(cat) {
    const qs = pickQuestions(cat.id);
    setQuestions(qs);
    setCurrent(0); setAnswers([]); setSelected(null);
    setAnswered(false); setFinalScore(null); setScoreSaved(false);
    setScreen("quiz");
  }

  function handleSelect(idx) {
    if (answered) return;
    const isCorrect = idx === questions[current].a;
    setSelected(idx);
    setAnswered(true);
    setAnswers(prev => [...prev, { selected: idx, correct: questions[current].a, isCorrect }]);
  }

  async function next() {
    const newAnswers = answers; // already updated in handleSelect
    if (current + 1 >= questions.length) {
      const total = newAnswers.filter(a => a.isCorrect).length;
      setFinalScore(total);
      if (username.trim()) await saveScore(username.trim(), activeCat, total, questions.length);
      setScreen("results");
    } else {
      setCurrent(c => c + 1); setSelected(null); setAnswered(false);
    }
  }

  function optClass(idx) {
    if (!answered) return "opt-btn";
    if (idx === questions[current].a) return "opt-btn correct";
    if (idx === selected && idx !== questions[current].a) return "opt-btn wrong";
    return "opt-btn dimmed";
  }

  const cat = activeCat ? CATEGORIES.find(c => c.id === activeCat) : null;
  const filteredLb = lbFilter === "all" ? leaderboard : leaderboard.filter(e => e.catId === lbFilter);
  const liveScore = answers.filter(a => a.isCorrect).length;

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="shell">
          {screen === "home" && (
            <>
              <div className="logo">Formula 1 · Quiz Challenge</div>
              <div className="tab-row">
                <button className={`tab${tab === "play" ? " active" : ""}`} onClick={() => setTab("play")}>Play</button>
                <button className={`tab${tab === "leaderboard" ? " active" : ""}`} onClick={() => { setTab("leaderboard"); loadLeaderboard(); }}>Leaderboard</button>
              </div>
              {tab === "play" && (
                <>
                  <h1 className="home-title">Choose your<br /><span>category</span></h1>
                  <p className="home-sub">8 random questions from a library of 100 per category. Works offline.</p>
                  <div className="username-row">
                    <span className="username-label">Your name</span>
                    <input className="username-input" placeholder="Enter your name for the leaderboard…" value={username} onChange={e => setUsername(e.target.value)} maxLength={24} />
                  </div>
                  <div className="category-grid">
                    {CATEGORIES.map(c => (
                      <button key={c.id} className={`cat-btn${activeCat === c.id ? " selected" : ""}`} onClick={() => setActiveCat(c.id)}>
                        <span className="cat-icon">{c.icon}</span>
                        <span className="cat-info"><span className="cat-label">{c.label}</span><span className="cat-sub">{c.sub}</span></span>
                        <span className="cat-arrow">→</span>
                      </button>
                    ))}
                  </div>
                  <button className="btn-start" disabled={!activeCat} onClick={() => startQuiz(cat)}>
                    {activeCat ? `Start ${cat.label} Quiz →` : "Select a category"}
                  </button>
                </>
              )}
              {tab === "leaderboard" && (
                <>
                  <div className="lb-header"><h2 className="lb-title">Leaderboard</h2></div>
                  <div className="lb-filter">
                    {[{ id: "all", label: "All" }, ...CATEGORIES.map(c => ({ id: c.id, label: c.icon + " " + c.label }))].map(f => (
                      <button key={f.id} className={`filter-btn${lbFilter === f.id ? " active" : ""}`} onClick={() => setLbFilter(f.id)}>{f.label}</button>
                    ))}
                  </div>
                  {filteredLb.length === 0 ? (
                    <div className="lb-empty">No scores yet. Be the first on the board!</div>
                  ) : (
                    <table className="lb-table">
                      <thead><tr><th>#</th><th>Player</th><th>Rank</th><th>Score</th></tr></thead>
                      <tbody>
                        {filteredLb.map((e, i) => {
                          const r = RANKS.find(r => r.label === e.rank) || RANKS[0];
                          const catInfo = CATEGORIES.find(c => c.id === e.catId);
                          return (
                            <tr key={i} className="lb-row">
                              <td><span className={i < 3 ? "pos top" : "pos"}>{i + 1}</span></td>
                              <td><div className="lb-name">{e.name}</div><div className="lb-cat">{catInfo ? catInfo.icon + " " + catInfo.label : ""}</div></td>
                              <td><span className="lb-rank-pill" style={{ background: r.bg, color: r.color }}>{e.rank}</span></td>
                              <td><div className="lb-score">{e.score}/{e.total}</div><div className="lb-pct">{e.pct}%</div></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </>
              )}
            </>
          )}

          {screen === "quiz" && questions.length > 0 && (
            <>
              <div className="progress-row">
                <span className="q-counter">Q{current + 1}/{questions.length}</span>
                <div className="prog-track"><div className="prog-fill" style={{ width: `${((current + (answered ? 1 : 0)) / questions.length) * 100}%` }} /></div>
                <span className="score-badge">{liveScore} pts</span>
              </div>
              {cat && <div className="cat-chip">{cat.icon} {cat.label}</div>}
              <div className="question-card"><p className="question-text">{questions[current].q}</p></div>
              <div className="options">
                {questions[current].o.map((opt, i) => (
                  <button key={i} className={optClass(i)} onClick={() => handleSelect(i)} disabled={answered}>{opt}</button>
                ))}
              </div>
              {answered && (
                <div className="next-row">
                  <button className="btn-next" onClick={next}>{current + 1 >= questions.length ? "See Results →" : "Next →"}</button>
                </div>
              )}
            </>
          )}

          {screen === "results" && finalScore !== null && (() => {
            const rank = getRank(finalScore, questions.length);
            return (
              <>
                <div className="results-header">
                  {cat && <div className="cat-chip" style={{ marginBottom: "1rem" }}>{cat.icon} {cat.label}</div>}
                  <div className="rank-pill" style={{ background: rank.bg, color: rank.color }}>{rank.label}</div>
                  <div className="big-score" style={{ color: rank.color }}>{finalScore}<span className="score-denom"> / {questions.length}</span></div>
                  <div className="rank-label" style={{ color: rank.color }}>{rank.label}</div>
                  <div className="rank-desc">{rank.desc}</div>
                  {scoreSaved && <div className="saved-note">✓ Score saved to leaderboard{username ? `, ${username}` : ""}!</div>}
                  {!username.trim() && <div className="no-save-note">Enter a name on the home screen to appear on the leaderboard.</div>}
                </div>
                <div className="divider" />
                <div className="review-list">
                  {questions.map((q, i) => {
                    const a = answers[i];
                    const ok = a?.isCorrect;
                    return (
                      <div key={i} className="review-item">
                        <span className={`ri-icon ${ok ? "ok" : "bad"}`}>{ok ? "✓" : "✗"}</span>
                        <div><div className="ri-q">{q.q}</div><div className="ri-ans" style={{color: ok ? "#1D9E75" : undefined}}>Correct: {q.o[q.a]}</div></div>
                      </div>
                    );
                  })}
                </div>
                <div className="results-actions">
                  <button className="btn-start" onClick={() => startQuiz(cat)}>Play Again →</button>
                  <button className="btn-ghost" onClick={() => { setScreen("home"); setTab("leaderboard"); loadLeaderboard(); }}>View Leaderboard →</button>
                  <button className="btn-ghost" onClick={() => { setScreen("home"); setTab("play"); }}>← Choose Another Category</button>
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </>
  );
}
