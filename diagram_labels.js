/* Short diagram descriptions. Original codebook labels/wording remain unchanged. */
(() => {
  'use strict';
  const labels = {
    OA020:'Same spouse or partner', OA023:'Previous partner still alive', OA030:'Living together',
    OA071:'Same residence as previous wave', OA079:'Other homes or apartments',
    OB000:'Life satisfaction', OB063:'Marital status', OB082:'Religious-service attendance',
    OC001:'Self-rated health', OC005:'High blood pressure', OC006:'Blood-pressure medication',
    OC010:'Diabetes', OC018:'Cancer, excluding skin cancer', OC030:'Lung disease', OC036:'Heart condition',
    OC053:'Stroke', OC065:'Emotional or psychiatric problems', OC070:'Arthritis', OC076:'Joint replacement',
    OC083:'Trouble falling asleep', OC084:'Waking during the night', OC085:'Waking too early',
    OC086:'Feeling rested in the morning', OC087:'Urinary incontinence', OC095:'Overall eyesight',
    OC096:'Distance vision', OC097:'Near vision', OC102:'Hearing-aid use', OC103:'Hearing',
    OC104:'Pain', OC107:'Other medical conditions', OC117:'Current cigarette smoking',
    OC128:'Alcohol use', OC129:'Drinking days per week', OC134:'At least 12 drinks over lifetime',
    OC150:'Depressed feelings in past year', OC223:'Vigorous activity frequency',
    OC224:'Moderate activity frequency', OC225:'Mild activity frequency', OC229:'Days confined to bed',
    OC232U2:'Sleep medication', OC240:'Shingles history', OC271:'Depression history',
    OC272:'Alzheimer’s diagnosis history', OC273:'Dementia diagnosis history', OC280:'Osteoporosis',
    OC281:'Bone-density test', OC283:'High cholesterol',
    OH001:'Living on a farm or ranch', OH002:'Type of home', OH004:'Home ownership or renting',
    OH020:'Current home value', OH024M1:'Property-backed loan: answer 1',
    OH024M2:'Property-backed loan: answer 2', OH024M3:'Property-backed loan: answer 3',
    OH056:'Home-equity credit', OH075:'Property tax', OH150:'Neighborhood safety',
    OH151:'Second-home ownership', OH301:'Change in home value', OHW351:'Local housing market',
    OI807:'Lung-function test: attempt 1', OI808:'Lung-function test: attempt 2', OI809:'Lung-function test: attempt 3',
    OI816:'Left-hand grip: attempt 1', OI834:'Measured height', OI841:'Measured weight in pounds',
    OI851:'Right-hand grip: attempt 1', OI852:'Left-hand grip: attempt 2', OI853:'Right-hand grip: attempt 2',
    OI859:'Systolic blood pressure: reading 1', OI860:'Diastolic blood pressure: reading 1', OI861:'Pulse: reading 1',
    OI864:'Systolic blood pressure: reading 2', OI865:'Diastolic blood pressure: reading 2', OI866:'Pulse: reading 2',
    OI869:'Systolic blood pressure: reading 3', OI870:'Diastolic blood pressure: reading 3', OI871:'Pulse: reading 3',
    OI880:'Semi-tandem balance time', OI881:'Movement during balance test', OI907:'Measured waist',
    OI966:'Hand injury, pain or surgery', OJ020:'Working for pay', OJ022:'Self-employment status',
    OJ578:'Self-reported retirement', OJ584:'Retirement satisfaction', OJ709:'Thinking about retirement beforehand',
    ON007:'Military health coverage', ON023:'Number of private health plans', ON032_1:'Prescription coverage: plan 1',
    ON048_1:'Others covered by plan 1', ON067:'Dental coverage', ON071:'Long-term-care insurance',
    ON099:'Overnight hospital stay', ON134:'Outpatient surgery', ON147:'Number of doctor visits',
    ON164:'Dental visit', ON168:'Out-of-pocket dental spending', ON175:'Regular prescription-drug use',
    ON178:'Plan covering drug costs', ON180:'Monthly out-of-pocket drug spending', ON188:'Taking less medication due to cost',
    ON189:'Home-health services', ON202:'Other health services', ON235:'Health-care satisfaction',
    ON282_1:'Start year of insurance plan 1', ON284_1:'Satisfaction with insurance plan 1',
    ON285:'Veterans Administration care', ON290:'Unable to afford medical care',
    ON291:'Having a usual place of care', ON292:'Type of usual place of care', ON293:'Difficulty finding a doctor',
    ON295:'Health-care satisfaction', ON332:'Other medical expenses', ON368:'Unusually high out-of-pocket costs',
    ON433_4:'Any doctor costs covered', ON433_5:'Any dental costs covered', ON433_6:'Any drug costs covered',
    ON434_4:'All doctor costs covered', ON434_5:'All dental costs covered', ON434_6:'All drug costs covered',
    ON435_4:'Over half of doctor costs covered', ON435_5:'Over half of dental costs covered', ON435_6:'Over half of drug costs covered',
    OP006:'Chance of leaving a $100,000 inheritance', OP016:'Chance of future paid work',
    OP097:'Following the stock market', OP175:'Chance of paying $1,500 medical costs',
    OP177:'Chance of paying $3,000 medical costs', OP178:'Chance of paying $8,000 medical costs',
    OP183:'Chance of lower Social Security benefits', OP185:'Expected future standard of living',
    OQ133:'Real-estate assets', OQ147:'Business or farm assets', OQ162:'IRA or Keogh accounts',
    OQ182:'Other retirement annuities', OQ215:'Pension income', OQ316:'Stocks and stock mutual funds',
    OQ330:'Bond assets', OQ344:'Checking, savings and money-market funds', OQ345:'Total value of bank accounts',
    OQ349:'Bank-account interest income', OQ356:'Savings certificates and Treasury bills',
    OQ370:'Vehicles', OQ371:'Total vehicle value', OQ375:'Other assets', OQ395:'Other income sources',
    OQ400:'Food-stamp receipt', OQ414:'Subsidized food at home', OQ415:'Having enough food',
    OQ417:'Weekly household food spending', OQ421:'Home-delivered food', OQ426:'Weekly spending on eating out',
    OQ446:'Filing an income-tax return', OQ447:'Itemizing tax deductions', OQ453:'Charitable donations',
    OQ464:'Assets in a trust', OQ477:'Other debts', OR002:'Buying or selling a home',
    OR023:'Home improvements', OT001:'Having a valid will', OT011:'Having life insurance',
    OT018:'Whole-life insurance policies', OT031:'New life insurance since last wave',
    OT036:'Lapsed life insurance since last wave', OW303:'Regular email use',
    OLB001B:'Activities with grandchildren', OLB001C:'Volunteering with young people',
    OLB001D:'Charity work', OLB001E:'Educational activities', OLB001F:'Sports, social or club events',
    OLB001G:'Nonreligious organizations', OLB001U:'Community arts groups',
    OLB001I:'Reading', OLB001K:'Word games', OLB001L:'Cards and other games', OLB001M:'Writing',
    OLB001N:'Computer use', OLB001O:'Maintenance or gardening', OLB001P:'Baking or cooking',
    OLB001Q:'Sewing or knitting', OLB001R:'Hobbies', OLB001S:'Sports or exercise', OLB001T:'Walking for 20 minutes',
    OLB002A:'Life close to ideal', OLB002B:'Excellent life circumstances', OLB002C:'Satisfaction with life',
    OLB002D:'Having important things in life', OLB002E:'Would change nothing about life',
    OLB003:'Living with a spouse or partner', OLB005:'Closeness to spouse or partner',
    OLB005A:'Enjoying time with partner', OLB005B:'Doing things with partner', OLB006:'Having children',
    OLB009:'Number of close children', OLB010:'Having other immediate family', OLB013:'Number of close family members',
    OLB013A:'Relatives in the neighborhood', OLB014:'Having friends', OLB017:'Number of close friends',
    OLB017A:'Close friends in the neighborhood',
    OLB018A:'Expecting things to go wrong', OLB018B:'Optimism about the future', OLB018C:'Expecting the best',
    OLB018D:'Expecting more good things', OLB018E:'Not expecting things to go well', OLB018F:'Not counting on good things',
    OLB018G:'Feeling goals are unreachable', OLB018H:'Feeling the future is hopeless', OLB018I:'Not expecting to get what one wants',
    OLB018J:'Feeling there is no use trying',
    OLB019A:'Lacking companionship', OLB019B:'Feeling left out', OLB019C:'Feeling isolated',
    OLB019D:'Feeling in tune with others', OLB019E:'Feeling alone', OLB019F:'Having someone to talk to',
    OLB019G:'Having someone to turn to', OLB019H:'Feeling understood', OLB019I:'Feeling close to others',
    OLB019J:'Feeling part of a group', OLB019K:'Having things in common with friends',
    OLB020A:'Feeling part of the neighborhood', OLB020B:'Vandalism and graffiti', OLB020C:'Trust in neighbors',
    OLB020D:'Fear of walking alone after dark', OLB020E:'Friendly neighbors', OLB020F:'Neighborhood cleanliness',
    OLB020G:'Help from neighbors', OLB020H:'Vacant neighborhood properties',
    OLB021A:'Feeling helpless with problems', OLB021B:'Others controlling what one can do',
    OLB021C:'Life beyond one’s control', OLB021D:'Little control over events', OLB021E:'Unable to solve problems',
    OLB022A:'Ability to achieve intended goals', OLB022B:'Finding a way to succeed', OLB022C:'Getting what one wants through effort',
    OLB022D:'Personal influence over the future', OLB022E:'Ability to do what one wants',
    OLB023:'Control over health', OLB024:'Control over social life', OLB025:'Control over finances',
    OLB025A:'Change in financial control', OLB027A:'Belief in God', OLB027B:'Belief in a divine plan',
    OLB027C:'Putting religious beliefs into practice', OLB027D:'Strength from religion',
    OLB028B01:'Things worsening with age', OLB028B02:'Same energy as last year', OLB028B3:'Feeling less useful with age',
    OLB028B4:'As happy as when younger', OLB028B5:'Aging better than expected', OLB028B6:'Satisfaction with aging',
    OLB028B7:'Stopping activities once enjoyed', OLB028B8:'Disliking getting older',
    OLB029A:'Being treated with less respect', OLB029B:'Receiving poorer service', OLB029C:'Others assuming low intelligence',
    OLB029D:'Others acting afraid', OLB029E:'Threats or harassment', OLB029F:'Worse treatment from doctors',
    OLB033A:'Enjoying plans for the future', OLB033B:'Daily activities feeling trivial', OLB033C:'Actively pursuing plans',
    OLB033D:'Feeling little point in accomplishments', OLB033E:'Feeling everything is already done',
    OLB033F:'Living one day at a time', OLB033G:'Sense of direction in life',
    OLB035:'Difficulty paying bills', OLB035A_1:'Ongoing health problems', OLB035A_2:'Partner or child health problems',
    OLB035A_3:'Family alcohol or drug problems', OLB035A_4:'Ongoing work difficulties', OLB035A_5:'Ongoing financial strain',
    OLB035A_6:'Ongoing housing problems', OLB035A_7:'Close-relationship problems', OLB035A_8:'Helping an ill friend or relative',
    OLB036:'Position on the social-standing ladder', OLB037:'Change in social-standing position',
    OLB043:'Pain yesterday', OLB044:'Feeling rested yesterday', OLB045:'Health yesterday',
    OLB047:'Watched TV yesterday', OLB050:'Worked or volunteered yesterday', OLB053:'Where work was done yesterday',
    OLB054:'Walked or exercised yesterday', OLB057:'Health activities yesterday', OLB060:'Traveled or commuted yesterday',
    OLB063:'Socialized with friends yesterday', OLB066:'Time at home alone yesterday', OLB069:'Ran errands yesterday',
    OLB072:'Currently working', OLB073A:'Leaving work: financial reason', OLB073B:'Leaving work: health-insurance reason',
    OLB074A:'Overall ability to work', OLB074B:'Ability to meet physical job demands',
    OLB074C:'Ability to meet mental job demands', OLB074D:'Ability to meet interpersonal demands',
    OLB075A:'Work hinders personal responsibilities', OLB075B:'Work leaves little energy for family',
    OLB075C:'Work worries outside work', OLB075D:'Home life hinders work', OLB075E:'Family life drains work energy',
    OLB075F:'Personal worries at work', OLB075G:'Work leaves personal time', OLB075H:'Work gives energy for personal life',
    OLB075I:'Work improves mood', OLB075J:'Enough time for work', OLB075K:'Family gives energy for work',
    OLB075L:'Family life improves mood', OLB076:'Job satisfaction',
  };
  const assign = (ids, descriptions) => ids.forEach((id,i)=>{ labels[id]=descriptions[i]; });
  for(let i=1;i<=5;i++) labels['OJ005M'+i]='Job status: answer '+i;
  for(let i=1;i<=9;i++) labels['OT017M'+i]='Named beneficiary: answer '+i;
  for(let i=1;i<=11;i++) labels['OLB030M'+i]='Reason for discrimination: answer '+i;
  const relationItems = ['Understanding feelings', 'Reliance in serious problems', 'Sharing worries', 'Excessive demands', 'Criticism', 'Being let down', 'Irritation'];
  for(const [prefix,group] of [['OLB004','partner'],['OLB007','children'],['OLB011','family'],['OLB015','friends']])
    relationItems.forEach((label,i)=>{labels[prefix+'ABCDEFG'[i]]=label+' — '+group;});
  for(const [prefix,group] of [['OLB008','children'],['OLB012','family'],['OLB016','friends']])
    ['Meeting in person','Phone contact','Letters or email','Social-media contact'].forEach((label,i)=>{labels[prefix+'ABCD'[i]]=label+' — '+group;});
  assign(Array.from({length:9},(_,i)=>'OLB005C'+(i+1)), ['Final say: major family issues','Final say: car purchases','Final say: appliances','Final say: saving money','Final say: investing savings','Final say: health insurance','Final say: doctors','Final say: TV choices','Final say: vacations']);
  assign(Array.from({length:5},(_,i)=>'OLB005D'+(i+1)), ['Responsibility for bills','Responsibility for tax filing','Responsibility for medical forms','Responsibility for groceries','Responsibility for meals']);
  assign('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(s=>'OLB031'+s).slice(0,25), ['Outgoing','Helpful','Reckless','Moody','Organized','Friendly','Warm','Worrying','Responsible','Lively','Caring','Nervous','Creative','Hardworking','Imaginative','Softhearted','Calm','Self-disciplined','Intelligent','Curious','Active','Careless','Broad-minded','Impulsive','Sympathetic']);
  assign(Array.from({length:6},(_,i)=>'OLB031Z_'+(i+1)), ['Cautious','Talkative','Sophisticated','Adventurous','Thorough','Thrifty']);
  assign(Array.from({length:6},(_,i)=>'OLB032A_'+(i+1)), ['Enjoying complex thinking','Enjoying new solutions','Abstract thinking','Preferring simple tasks','Avoiding deep thinking','Thinking only as much as necessary']);
  assign(Array.from({length:5},(_,i)=>'OLB032_'+(i+1)), ['Risk-taking while driving','Financial risk-taking','Leisure and sports risk-taking','Work-related risk-taking','Health-related risk-taking']);
  assign('ABCDEFG'.split('').map(s=>'OLB034'+s), ['Satisfaction with home','Satisfaction with local area','Satisfaction with leisure','Satisfaction with family life','Satisfaction with finances','Satisfaction with household income','Satisfaction with health']);
  assign('ABCDEFGHIJKLMNOPQRSTUVWXY'.split('').map(s=>'OLB026'+s), ['Afraid','Upset','Determined','Enthusiastic','Guilty','Active','Proud','Interested','Scared','Frustrated','Happy','Bored','Hostile','Jittery','Ashamed','Attentive','Content','Nervous','Sad','Inspired','Hopeful','Alert','Distressed','Calm','Excited']);
  assign('ABCDEFGHIJK'.split('').map(s=>'OLB042'+s), ['Frustrated yesterday','Sad yesterday','Enthusiastic yesterday','Lonely yesterday','Content yesterday','Worried yesterday','Bored yesterday','Happy yesterday','Angry yesterday','Tired yesterday','Stressed yesterday']);
  for(const [prefix,activity] of [['049','TV'],['052','work or volunteering'],['056','exercise'],['059','health activities'],['062','travel'],['065','socializing'],['068','home alone'],['071','errands']])
    ['Happy','Interested','Frustrated','Sad','Content','Bored','Pain'].forEach((label,i)=>{labels['OLB'+prefix+'ABCDEFG'[i]]=label+' during '+activity;});
  for(const [prefix,activity] of [['048','TV'],['055','exercise'],['058','health activities'],['061','travel'],['064','socializing'],['067','home alone'],['070','errands']]) {
    labels['OLB'+prefix+'_HR']=activity+' time: hours';
    labels['OLB'+prefix+'_MI']=activity+' time: minutes';
  }
  window.DIAGRAM_VARIABLE_LABELS = Object.freeze(labels);
})();
