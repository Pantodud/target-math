async function __qbjs_run() {
/* global constants: */ const MAX_BTNS  =    128; const SCR_W  =    360; const SCR_H  =    640; 
/* shared variables: */ var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var helpOpen = 0; var helpPage = 0; var helpLines = QB.initArray([0], ''); var helpLineCount = 0; var hintStage = 0; var appMode = 0; var modePage = 0; var statusMsg = ''; var statusIsError = 0; var soundMuted = 0; var scoreTotal = 0; var solvedCount = 0; var retryOnFail = 0; var pendingToneFreq = 0; var pendingToneDur = 0; var pendingWinChime = 0; var poolNums = QB.initArray([0], 0); var poolUsed = QB.initArray([0], 0); var poolCount = 0; var targetNum = 0; var exprStr = ''; var exprTokens = QB.initArray([0], ''); var exprTokKind = QB.initArray([0], 0); var exprTokPool = QB.initArray([0], 0); var exprLen = 0; var roundSolved = 0; var hintText = ''; var savedPool = QB.initArray([0], 0); var savedPoolCount = 0; var savedTarget = 0; var savedHint = ''; var mathlerTarget = 0; var mathlerSecret = ''; var mathlerGuesses = QB.initArray([0], ''); var mathlerMarks = QB.initArray([0], 0); var mathlerCurRow = 0; var mathlerOver = 0; var mathlerWon = 0; var savedMathSecret = ''; var savedMathTarget = 0; var cageGrid = QB.initArray([0], 0); var cageSol = QB.initArray([0], 0); var cageId = QB.initArray([0], 0); var cageClue = QB.initArray([0], ''); var cageCount = 0; var cageSelR = 0; var cageSelC = 0; var crossShaded = QB.initArray([0], 0); var crossGrid = QB.initArray([0], 0); var crossSol = QB.initArray([0], 0); var crossRowClue = QB.initArray([0], 0); var crossColClue = QB.initArray([0], 0); var crossSelR = 0; var crossSelC = 0; var nonoSize = 0; var otherGrid = QB.initArray([0], 0); var otherSol = QB.initArray([0], 0); var otherRowClue = QB.initArray([0], ''); var otherColClue = QB.initArray([0], ''); var cellLocked = QB.initArray([0], 0); var magicGrid = QB.initArray([0], 0); var magicSol = QB.initArray([0], 0); var magicPool = QB.initArray([0], 0); var magicTarget = 0; var magicSelR = 0; var magicSelC = 0; var futoGrid = QB.initArray([0], 0); var futoSol = QB.initArray([0], 0); var futoHSign = QB.initArray([0], 0); var futoVSign = QB.initArray([0], 0); var futoSelR = 0; var futoSelC = 0; var pyrGrid = QB.initArray([0], 0); var pyrSol = QB.initArray([0], 0); var pyrSelR = 0; var pyrSelC = 0; var primeTarget = 0; var primeFactors = QB.initArray([0], 0); var primeCount = 0; var primeFactorGoal = 0; var primeList = QB.initArray([0], 0); var p250Index = 0; var p250Input = ''; var p250Streak = 0; var p250ListOpen = 0; var p250ListPage = 0; var bSubMode = 0; var bProdRangeMode = 0; var bMinFac = 0; var bMaxFac = 0; var bFixedTbl = 0; var bEditField = 0; var bRootDeg = 0; var bRootMaxVal = 0; var bReplayFails = 0; var bFailCount = 0; var bFailLabel = QB.initArray([0], ''); var bFailAns = QB.initArray([0], 0); var bCurrentIsFail = 0; var bPaused = 0; var bBulletIsDud = 0; var bDudPopTimer = 0; var bPlaneX = 0; var bPlaneDir = 0; var bDropX = 0; var bBombDropped = 0; var bBombX = 0; var bBombY = 0; var bBombSpeed = 0; var bBombLabel = ''; var bBombAnswer = 0; var bInputStr = ''; var bStreakHits = 0; var bBulletActive = 0; var bBulletY = 0; var bFxTimer = 0; var bFxType = 0; var bFxX = 0; var bFxY = 0; var evalSrc = ''; var evalPos = 0; var evalErr = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   helpOpen = 0;  /* INTEGER */ 
   helpPage = 0;  /* INTEGER */ 
   QB.resizeArray(helpLines, [{l: 1,u: 60}], '', false);  /* STRING */ 
   helpLineCount = 0;  /* INTEGER */ 
   hintStage = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   modePage = 0;  /* INTEGER */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   soundMuted = 0;  /* INTEGER */ 
   scoreTotal = 0;  /* LONG */ 
   solvedCount = 0;  /* LONG */ 
   retryOnFail = 0;  /* INTEGER */ 
   pendingToneFreq = 0;  /* INTEGER */ 
   pendingToneDur = 0;  /* INTEGER */ 
   pendingWinChime = 0;  /* INTEGER */ 
   QB.resizeArray(poolNums, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   QB.resizeArray(poolUsed, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   poolCount = 0;  /* INTEGER */ 
   targetNum = 0;  /* INTEGER */ 
   exprStr = '';  /* STRING */ 
   QB.resizeArray(exprTokens, [{l: 1,u: 20}], '', false);  /* STRING */ 
   QB.resizeArray(exprTokKind, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   QB.resizeArray(exprTokPool, [{l: 1,u: 20}], 0, false);  /* INTEGER */ 
   exprLen = 0;  /* INTEGER */ 
   roundSolved = 0;  /* INTEGER */ 
   hintText = '';  /* STRING */ 
   QB.resizeArray(savedPool, [{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   savedPoolCount = 0;  /* INTEGER */ 
   savedTarget = 0;  /* INTEGER */ 
   savedHint = '';  /* STRING */ 
   mathlerTarget = 0;  /* INTEGER */ 
   mathlerSecret = '';  /* STRING */ 
   QB.resizeArray(mathlerGuesses, [{l: 1,u: 6}], '', false);  /* STRING */ 
   QB.resizeArray(mathlerMarks, [{l: 1,u: 6},{l: 1,u: 6}], 0, false);  /* INTEGER */ 
   mathlerCurRow = 0;  /* INTEGER */ 
   mathlerOver = 0;  /* INTEGER */ 
   mathlerWon = 0;  /* INTEGER */ 
   savedMathSecret = '';  /* STRING */ 
   savedMathTarget = 0;  /* INTEGER */ 
   QB.resizeArray(cageGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageId, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(cageClue, [{l: 1,u: 16}], '', false);  /* STRING */ 
   cageCount = 0;  /* INTEGER */ 
   cageSelR = 0;  /* INTEGER */ cageSelC = 0;  /* INTEGER */ 
   QB.resizeArray(crossShaded, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossRowClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(crossColClue, [{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   crossSelR = 0;  /* INTEGER */ crossSelC = 0;  /* INTEGER */ 
   nonoSize = 0;  /* INTEGER */ 
   QB.resizeArray(otherGrid, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherSol, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(otherRowClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(otherColClue, [{l: 1,u: 10}], '', false);  /* STRING */ 
   QB.resizeArray(cellLocked, [{l: 1,u: 10},{l: 1,u: 10}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicGrid, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicSol, [{l: 1,u: 3},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(magicPool, [{l: 1,u: 9}], 0, false);  /* INTEGER */ 
   magicTarget = 0;  /* INTEGER */ 
   magicSelR = 0;  /* INTEGER */ magicSelC = 0;  /* INTEGER */ 
   QB.resizeArray(futoGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoHSign, [{l: 1,u: 4},{l: 1,u: 3}], 0, false);  /* INTEGER */ 
   QB.resizeArray(futoVSign, [{l: 1,u: 3},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   futoSelR = 0;  /* INTEGER */ futoSelC = 0;  /* INTEGER */ 
   QB.resizeArray(pyrGrid, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   QB.resizeArray(pyrSol, [{l: 1,u: 4},{l: 1,u: 4}], 0, false);  /* INTEGER */ 
   pyrSelR = 0;  /* INTEGER */ pyrSelC = 0;  /* INTEGER */ 
   primeTarget = 0;  /* LONG */ 
   QB.resizeArray(primeFactors, [{l: 1,u: 12}], 0, false);  /* INTEGER */ 
   primeCount = 0;  /* INTEGER */ 
   primeFactorGoal = 0;  /* INTEGER */ 
   QB.resizeArray(primeList, [{l: 1,u: 250}], 0, false);  /* INTEGER */ 
   p250Index = 0;  /* INTEGER */ 
   p250Input = '';  /* STRING */ 
   p250Streak = 0;  /* INTEGER */ 
   p250ListOpen = 0;  /* INTEGER */ 
   p250ListPage = 0;  /* INTEGER */ 
   bSubMode = 0;  /* INTEGER */ 
   bProdRangeMode = 0;  /* INTEGER */ 
   bMinFac = 0;  /* INTEGER */ 
   bMaxFac = 0;  /* INTEGER */ 
   bFixedTbl = 0;  /* INTEGER */ 
   bEditField = 0;  /* INTEGER */ 
   bRootDeg = 0;  /* INTEGER */ 
   bRootMaxVal = 0;  /* LONG */ 
   bReplayFails = 0;  /* INTEGER */ 
   bFailCount = 0;  /* INTEGER */ 
   QB.resizeArray(bFailLabel, [{l: 1,u: 40}], '', false);  /* STRING */ 
   QB.resizeArray(bFailAns, [{l: 1,u: 40}], 0, false);  /* LONG */ 
   bCurrentIsFail = 0;  /* INTEGER */ 
   bPaused = 0;  /* INTEGER */ 
   bBulletIsDud = 0;  /* INTEGER */ 
   bDudPopTimer = 0;  /* INTEGER */ 
   bPlaneX = 0;  /* SINGLE */ 
   bPlaneDir = 0;  /* INTEGER */ 
   bDropX = 0;  /* SINGLE */ 
   bBombDropped = 0;  /* INTEGER */ 
   bBombX = 0;  /* SINGLE */ 
   bBombY = 0;  /* SINGLE */ 
   bBombSpeed = 0;  /* SINGLE */ 
   bBombLabel = '';  /* STRING */ 
   bBombAnswer = 0;  /* LONG */ 
   bInputStr = '';  /* STRING */ 
   bStreakHits = 0;  /* INTEGER */ 
   bBulletActive = 0;  /* INTEGER */ 
   bBulletY = 0;  /* SINGLE */ 
   bFxTimer = 0;  /* INTEGER */ 
   bFxType = 0;  /* INTEGER */ 
   bFxX = 0;  /* SINGLE */ 
   bFxY = 0;  /* SINGLE */ 
   evalSrc = '';  /* STRING */ 
   evalPos = 0;  /* INTEGER */ 
   evalErr = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  SCR_W,    SCR_H,    32)));
   QB.sub__Title( "Target-Number Synthesis v2.3");
   appMode = Math.round(  1 );
   modePage = Math.round(  0 );
   soundMuted = Math.round(  0 );
   retryOnFail = Math.round(  1 );
   scoreTotal = Math.round(  0 );
   solvedCount = Math.round(  0 );
   pendingToneFreq = Math.round(  0 );
   pendingToneDur = Math.round(  0 );
   pendingWinChime = Math.round(  0 );
   await sub_InitCagePuzzle();
   await sub_InitCrossSumPuzzle();
   nonoSize = Math.round(  5 );
   await sub_InitOtherPuzzle();
   await sub_InitMagicPuzzle();
   await sub_InitFutoPuzzle();
   await sub_InitPyramidPuzzle();
   await sub_InitPrimePuzzle();
   await sub_BuildFirst250Primes();
   await sub_InitPrime250Mode();
   await sub_InitBomberDefaults();
   await sub_SetupMode(  1,    0);
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var hit = 0;  /* INTEGER */ 
   var ___v837145 = 0; ___l8831810: do { if (QB.halted()) { return; }___v837145++;   if (___v837145 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v521137 = 0; ___l8665743: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v521137++;   if (___v521137 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            hit = Math.round(  0 );
            var ___v6771300 = 0; ___l8306395: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v6771300++;   if (___v6771300 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     if (( helpOpen ==   0 &  p250ListOpen ==   0)  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    5))  ==  "HELP_"  | (QB.func_Left( QB.arrayValue(btns, [ i]).value .action,    10))  ==  "P250_LIST_" ) {
                        await sub_HandleClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                        hit = Math.round(  1 );
                        break ___l8306395;
                     }
                  }
               }
            } 
            if ( hit ==   0) {
               prevMb = Math.round(  mb );
            }
         }
         prevMb = Math.round(  mb );
      }
      if ( appMode ==   13 &  helpOpen ==   0) {
         await sub_UpdateBomberFrame();
      }
      await sub_DrawScreen();
      QB.sub__Display();
      await sub_FlushQueuedAudio();
   } while ((1));
}
async function sub_FlushQueuedAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
      pendingWinChime = Math.round(  0 );
      return;
   }
   if ( pendingWinChime > 0) {
      ___v9870915: { var ___v289547 =  pendingWinChime; 
         if (___v289547 ==  3) {___v93488: { 
         await sub_EmitTone(  523,    70);
         pendingWinChime = Math.round(  2 );
         } } else if (___v289547 ==  2) {___v4400745: { 
         await sub_EmitTone(  659,    70);
         pendingWinChime = Math.round(  1 );
         } } else if (___v289547 ==  1) {___v929046: { 
         await sub_EmitTone(  784,    110);
         pendingWinChime = Math.round(  0 );
       }  } } 
      return;
   }
   if ( pendingToneFreq > 0 &  pendingToneDur > 0) {
      await sub_EmitTone(  pendingToneFreq,    pendingToneDur);
      pendingToneFreq = Math.round(  0 );
      pendingToneDur = Math.round(  0 );
   }
}
async function sub_SetupMode(m/*INTEGER*/,isRetry/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); isRetry = Math.round(isRetry); 
/* implicit variables: */ 
   appMode = Math.round(  m );
   statusIsError = Math.round(  0 );
   roundSolved = Math.round(  0 );
   hintStage = Math.round(  0 );
   exprLen = Math.round(  0 );
   exprStr = "";
   ___v6849948: { var ___v9868924 =  m; 
      if (___v9868924 ==  1) {___v6379898: { 
      if ( isRetry ==   1 &  savedPoolCount ==   4) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY 24: use all 4 numbers once.";
      } else {
         await sub_GenerateVerified24();
      }
      } } else if (___v9868924 ==  2) {___v745981: { 
      if ( isRetry ==   1 &  savedPoolCount ==   6) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Countdown: hit target.";
      } else {
         await sub_GenerateVerifiedCountdown();
      }
      } } else if (___v9868924 ==  3) {___v5654935: { 
      if ( isRetry ==   1 &  savedPoolCount ==   5) {
         await sub_RestoreSynthesisSnapshot();
         statusMsg = "RETRY Krypto: use all 5 cards once.";
      } else {
         await sub_GenerateVerifiedKrypto();
      }
      } } else if (___v9868924 ==  4) {___v6281465: { 
      if ( isRetry ==   1 & (QB.func_Len(  savedMathSecret))  ==   6) {
         await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
         statusMsg = "RETRY Mathler: = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      } else {
         await sub_GenerateVerifiedMathler();
      }
      } } else if (___v9868924 ==  5) {___v216694: { 
      if ( isRetry ==   0) {
         await sub_InitCagePuzzle();
      } else {
         await sub_ClearCageInputs();
      }
      statusMsg = "Cage: 1-4 per row/col, match clues.";
      } } else if (___v9868924 ==  6) {___v5341549: { 
      if ( isRetry ==   0) {
         await sub_InitCrossSumPuzzle();
      } else {
         await sub_ClearCrossSumInputs();
      }
      statusMsg = "CrossSum: match row & col sums.";
      } } else if (___v9868924 ==  7) {___v6050360: { 
      if ( isRetry ==   0) {
         await sub_InitOtherPuzzle();
      } else {
         await sub_ClearOtherInputs();
      }
      statusMsg = "NONOGRAM: fill cells to match clues.";
      } } else if (___v9868924 ==  8) {___v5048805: { 
      if ( isRetry ==   0) {
         await sub_InitMagicPuzzle();
      } else {
         await sub_ClearMagicInputs();
      }
      statusMsg = "MagicSq: rows/cols/diags = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))));
      } } else if (___v9868924 ==  9) {___v6553834: { 
      if ( isRetry ==   0) {
         await sub_InitFutoPuzzle();
      } else {
         await sub_ClearFutoInputs();
      }
      statusMsg = "Futoshiki: 1-4 row/col + < > signs.";
      } } else if (___v9868924 ==  10) {___v912650: { 
      if ( isRetry ==   0) {
         await sub_InitPyramidPuzzle();
      } else {
         await sub_ClearPyramidInputs();
      }
      statusMsg = "Pyramid: each brick = sum below it.";
      } } else if (___v9868924 ==  11) {___v8089499: { 
      if ( isRetry ==   0) {
         await sub_InitPrimePuzzle();
      } else {
         await sub_ClearPrimeInputs();
      }
      statusMsg = "Primes: multiply primes to hit target.";
      } } else if (___v9868924 ==  12) {___v5174063: { 
      if ( isRetry ==   0) {
         await sub_InitPrime250Mode();
      } else {
         p250Input = "";
      }
      statusMsg = "250Primes: enter Prime #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + ".";
      } } else if (___v9868924 ==  13) {___v9950033: { 
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      if ( bSubMode ==   0) {
         statusMsg = "Product: type A*B to intercept bomb!";
      } else {
         statusMsg = "Root: type "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "-root to intercept!";
      }
    }  } } 
}
async function sub_InitCagePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var dr = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var dc = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var curId = 0;  /* INTEGER */ var nr = 0;  /* INTEGER */ var nc = 0;  /* INTEGER */ var dir = 0;  /* INTEGER */ var tries = 0;  /* INTEGER */ 
   var cellsR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellsC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var cellCnt = 0;  /* INTEGER */ 
   var sumV = 0;  /* INTEGER */ var prodV = 0;  /* INTEGER */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ var opPick = 0;  /* INTEGER */ 
   var ___v4050795 = 0; ___l1908135: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v4050795++;   if (___v4050795 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v2161272 = 0; ___l2946912: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v2161272++;   if (___v2161272 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v988082 = 0; ___l1185062: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v988082++;   if (___v988082 % 100 == 0) { await QB.autoLimit(); }
      var ___v7922049 = 0; ___l330852: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7922049++;   if (___v7922049 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(cageSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   QB.arrayValue(dr, [ 1]).value = Math.round(  - 1 );
   QB.arrayValue(dr, [ 2]).value = Math.round(  1 );
   QB.arrayValue(dr, [ 3]).value = Math.round(  0 );
   QB.arrayValue(dr, [ 4]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 1]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 2]).value = Math.round(  0 );
   QB.arrayValue(dc, [ 3]).value = Math.round(  - 1 );
   QB.arrayValue(dc, [ 4]).value = Math.round(  1 );
   curId = Math.round(  0 );
   var ___v2761833 = 0; ___l2664938: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2761833++;   if (___v2761833 % 100 == 0) { await QB.autoLimit(); }
      var ___v3226627 = 0; ___l8869463: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v3226627++;   if (___v3226627 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cageId, [ r ,   c]).value  ==   0) {
            curId = Math.round(  curId +  1 );
            QB.arrayValue(cageId, [ r ,   c]).value = Math.round(  curId );
            cellCnt = Math.round(  1 );
            QB.arrayValue(cellsR, [ 1]).value = Math.round(  r );
            QB.arrayValue(cellsC, [ 1]).value = Math.round(  c );
            var targetSize = 0;  /* INTEGER */ 
            targetSize = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
            var ___v4570412 = 0; ___l6489975: for ( tries=  1; (1 > 0) ? ( tries <=  8) : ( tries >=  8);  tries+=1) { if (QB.halted()) { return; } ___v4570412++;   if (___v4570412 % 100 == 0) { await QB.autoLimit(); }
               if ( cellCnt >=  targetSize) {
                  break ___l6489975;
               }
               i = Math.round( (QB.func_Int( QB.func_Rnd() *  cellCnt))  +  1 );
               dir = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
               nr = Math.round( QB.arrayValue(cellsR, [ i]).value  + QB.arrayValue(dr, [ dir]).value );
               nc = Math.round( QB.arrayValue(cellsC, [ i]).value  + QB.arrayValue(dc, [ dir]).value );
               if ( nr >=  1 &  nr <=  4 &  nc >=  1 &  nc <=  4) {
                  if (QB.arrayValue(cageId, [ nr ,   nc]).value  ==   0) {
                     QB.arrayValue(cageId, [ nr ,   nc]).value = Math.round(  curId );
                     cellCnt = Math.round(  cellCnt +  1 );
                     QB.arrayValue(cellsR, [ cellCnt]).value = Math.round(  nr );
                     QB.arrayValue(cellsC, [ cellCnt]).value = Math.round(  nc );
                  }
               }
            } 
            sumV = Math.round(  0 );
            prodV = Math.round(  1 );
            minV = Math.round(  99 );
            maxV = Math.round(  0 );
            var ___v6110283 = 0; ___l6092652: for ( i=  1; (1 > 0) ? ( i <=  cellCnt) : ( i >=  cellCnt);  i+=1) { if (QB.halted()) { return; } ___v6110283++;   if (___v6110283 % 100 == 0) { await QB.autoLimit(); }
               t = Math.round( QB.arrayValue(cageSol, [QB.arrayValue(cellsR, [ i]).value  ,  QB.arrayValue(cellsC, [ i]).value]).value );
               sumV = Math.round(  sumV +  t );
               prodV = Math.round(  prodV *  t );
               if ( t < minV) {
                  minV = Math.round(  t );
               }
               if ( t > maxV) {
                  maxV = Math.round(  t );
               }
            } 
            if ( cellCnt ==   1) {
               QB.arrayValue(cageClue, [ curId]).value = (QB.func__Trim( (QB.func_Str(  sumV))));
            } else if ( cellCnt ==   2) {
               opPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
               if ( opPick ==   3 & ( maxV -  minV)  ==   0) {
                  opPick = Math.round(  1 );
               }
               ___v9981324: { var ___v6679339 =  opPick; 
                  if (___v6679339 ==  1) {___v4422904: { 
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
                  } } else if (___v6679339 ==  2) {___v9930561: { 
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
                  } } else { ___v1285398: { 
                  QB.arrayValue(cageClue, [ curId]).value = "-"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))));
                }  } } 
            } else {
               if ( prodV <=  64 & (QB.func_Rnd() < 0.45) ) {
                  QB.arrayValue(cageClue, [ curId]).value = "*"  + (QB.func__Trim( (QB.func_Str(  prodV))));
               } else {
                  QB.arrayValue(cageClue, [ curId]).value = "+"  + (QB.func__Trim( (QB.func_Str(  sumV))));
               }
            }
         }
      } 
   } 
   cageCount = Math.round(  curId );
   cageSelR = Math.round(  1 );
   cageSelC = Math.round(  1 );
   await sub_ClearCageInputs();
}
async function sub_ClearCageInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var r2 = 0;  /* INTEGER */ var c2 = 0;  /* INTEGER */ var cnt = 0;  /* INTEGER */ 
   var ___v2581533 = 0; ___l462465: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2581533++;   if (___v2581533 % 100 == 0) { await QB.autoLimit(); }
      var ___v5049973 = 0; ___l9148522: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5049973++;   if (___v5049973 % 100 == 0) { await QB.autoLimit(); }
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         cnt = Math.round(  0 );
         var ___v9494931 = 0; ___l7413370: for ( r2=  1; (1 > 0) ? ( r2 <=  4) : ( r2 >=  4);  r2+=1) { if (QB.halted()) { return; } ___v9494931++;   if (___v9494931 % 100 == 0) { await QB.autoLimit(); }
            var ___v4560587 = 0; ___l7609990: for ( c2=  1; (1 > 0) ? ( c2 <=  4) : ( c2 >=  4);  c2+=1) { if (QB.halted()) { return; } ___v4560587++;   if (___v4560587 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r2 ,   c2]).value  ==   id) {
                  cnt = Math.round(  cnt +  1 );
               }
            } 
         } 
         if ( cnt ==   1) {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round( QB.arrayValue(cageSol, [ r ,   c]).value );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  1 );
         } else {
            QB.arrayValue(cageGrid, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_InitCrossSumPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   hintStage = Math.round(  0 );
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ var maskOk = 0;  /* INTEGER */ 
   var runLen = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var openR = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openC = QB.initArray([{l: 1,u: 16}], 0);  /* INTEGER */ var openCnt = 0;  /* INTEGER */ 
   var stepsLeft = 0;  /* LONG */ 
   var ___v700816 = 0; ___l6696467: for ( attempt=  1; (1 > 0) ? ( attempt <=  12) : ( attempt >=  12);  attempt+=1) { if (QB.halted()) { return; } ___v700816++;   if (___v700816 % 100 == 0) { await QB.autoLimit(); }
      var ___v5906720 = 0; ___l9326807: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5906720++;   if (___v5906720 % 100 == 0) { await QB.autoLimit(); }
         var ___v7254487 = 0; ___l5668322: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7254487++;   if (___v7254487 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      if (QB.func_Rnd() < 0.70) {
         QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.65) {
         QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      }
      if (QB.func_Rnd() < 0.45) {
         QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      }
      maskOk = Math.round(  1 );
      var ___v4836051 = 0; ___l1758078: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4836051++;   if (___v4836051 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v7135071 = 0; ___l2710895: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7135071++;   if (___v7135071 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      var ___v9410715 = 0; ___l1591426: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9410715++;   if (___v9410715 % 100 == 0) { await QB.autoLimit(); }
         runLen = Math.round(  0 );
         var ___v9151770 = 0; ___l9262783: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9151770++;   if (___v9151770 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
               runLen = Math.round(  runLen +  1 );
            } else {
               if ( runLen ==   1) {
                  maskOk = Math.round(  0 );
               }
               runLen = Math.round(  0 );
            }
         } 
         if ( runLen ==   1) {
            maskOk = Math.round(  0 );
         }
      } 
      if ( maskOk ==   1) {
         openCnt = Math.round(  0 );
         var ___v5163548 = 0; ___l3024238: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5163548++;   if (___v5163548 % 100 == 0) { await QB.autoLimit(); }
            var ___v9350117 = 0; ___l4350476: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9350117++;   if (___v9350117 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
                  openCnt = Math.round(  openCnt +  1 );
                  QB.arrayValue(openR, [ openCnt]).value = Math.round(  r );
                  QB.arrayValue(openC, [ openCnt]).value = Math.round(  c );
               }
            } 
         } 
         if ( openCnt >=  4) {
            stepsLeft = Math.round(  4000 );
            ok = Math.round( (await func_FillCrossSol(  1,   openR ,   openC ,    openCnt,    stepsLeft)) );
            if ( ok ==   1) {
               break ___l6696467;
            }
         }
      }
   } 
   if ( ok !=   1) {
      var ___v2754340 = 0; ___l8544918: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2754340++;   if (___v2754340 % 100 == 0) { await QB.autoLimit(); }
         var ___v9918224 = 0; ___l1619603: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9918224++;   if (___v9918224 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(crossShaded, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
            QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         } 
      } 
      QB.arrayValue(crossShaded, [ 1 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 1 ,   4]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 3 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   1]).value = Math.round(  1 );
      QB.arrayValue(crossShaded, [ 4 ,   2]).value = Math.round(  1 );
      QB.arrayValue(crossSol, [ 1 ,   2]).value = Math.round(  8 );
      QB.arrayValue(crossSol, [ 1 ,   3]).value = Math.round(  9 );
      QB.arrayValue(crossSol, [ 2 ,   1]).value = Math.round(  3 );
      QB.arrayValue(crossSol, [ 2 ,   2]).value = Math.round(  4 );
      QB.arrayValue(crossSol, [ 2 ,   3]).value = Math.round(  5 );
      QB.arrayValue(crossSol, [ 2 ,   4]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 3 ,   2]).value = Math.round(  7 );
      QB.arrayValue(crossSol, [ 3 ,   3]).value = Math.round(  2 );
      QB.arrayValue(crossSol, [ 4 ,   3]).value = Math.round(  6 );
      QB.arrayValue(crossSol, [ 4 ,   4]).value = Math.round(  3 );
   }
   var ___v8126085 = 0; ___l2214134: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8126085++;   if (___v8126085 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(crossRowClue, [ r]).value = Math.round(  0 );
      QB.arrayValue(crossColClue, [ r]).value = Math.round(  0 );
   } 
   var ___v593027 = 0; ___l8866186: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v593027++;   if (___v593027 % 100 == 0) { await QB.autoLimit(); }
      var ___v5161228 = 0; ___l5446072: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5161228++;   if (___v5161228 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            QB.arrayValue(crossRowClue, [ r]).value = Math.round( QB.arrayValue(crossRowClue, [ r]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
            QB.arrayValue(crossColClue, [ c]).value = Math.round( QB.arrayValue(crossColClue, [ c]).value  + QB.arrayValue(crossSol, [ r ,   c]).value );
         }
      } 
   } 
   crossSelR = Math.round(  1 );
   crossSelC = Math.round(  1 );
   var ___v2566544 = 0; ___l67884: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2566544++;   if (___v2566544 % 100 == 0) { await QB.autoLimit(); }
      var ___v837920 = 0; ___l5289682: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v837920++;   if (___v837920 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            crossSelR = Math.round(  r );
            crossSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function func_FillCrossSol(idx/*INTEGER*/,openR/*INTEGER*/,openC/*INTEGER*/,openCnt/*INTEGER*/,stepsLeft/*LONG*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); openCnt = Math.round(openCnt); stepsLeft = Math.round(stepsLeft); 
var FillCrossSol = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var digits = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   if ( stepsLeft <=  0) {
      FillCrossSol = Math.round(  0 );
      return FillCrossSol;
   }
   stepsLeft = Math.round(  stepsLeft -  1 );
   if ( idx > openCnt) {
      FillCrossSol = Math.round(  1 );
      return FillCrossSol;
   }
   var ___v4892119 = 0; ___l9915251: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v4892119++;   if (___v4892119 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(digits, [ i]).value = Math.round(  i );
   } 
   var ___v2886262 = 0; ___l5209928: for ( i=  9; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v2886262++;   if (___v2886262 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(digits, [ i]).value );
      QB.arrayValue(digits, [ i]).value = Math.round( QB.arrayValue(digits, [ j]).value );
      QB.arrayValue(digits, [ j]).value = Math.round(  t );
   } 
   r = Math.round( QB.arrayValue(openR, [ idx]).value );
   c = Math.round( QB.arrayValue(openC, [ idx]).value );
   var ___v3390676 = 0; ___l842978: for ( i=  1; (1 > 0) ? ( i <=  9) : ( i >=  9);  i+=1) { if (QB.halted()) { return; } ___v3390676++;   if (___v3390676 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsValidCrossRunDigit(  r,    c,   QB.arrayValue(digits, [ i]).value))  ==   1) {
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round( QB.arrayValue(digits, [ i]).value );
         if ((await func_FillCrossSol(  idx +  1,   openR ,   openC ,    openCnt,    stepsLeft))  ==   1) {
            FillCrossSol = Math.round(  1 );
            return FillCrossSol;
         }
         QB.arrayValue(crossSol, [ r ,   c]).value = Math.round(  0 );
      }
   } 
   FillCrossSol = Math.round(  0 );
return FillCrossSol;
}
async function func_IsValidCrossRunDigit(r/*INTEGER*/,c/*INTEGER*/,v/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); c = Math.round(c); v = Math.round(v); 
var IsValidCrossRunDigit = null;
/* implicit variables: */ 
   var k = 0;  /* INTEGER */ 
   var ___v9944561 = 0; ___l8369043: for ( k=  c -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v9944561++;   if (___v9944561 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l8369043;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v2056965 = 0; ___l2561149: for ( k=  c +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v2056965++;   if (___v2056965 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ r ,   k]).value  ==   1) {
         break ___l2561149;
      }
      if (QB.arrayValue(crossSol, [ r ,   k]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v4215574 = 0; ___l3407775: for ( k=  r -  1; ( - 1 > 0) ? ( k <=  1) : ( k >=  1);  k+= - 1) { if (QB.halted()) { return; } ___v4215574++;   if (___v4215574 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l3407775;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   var ___v6965815 = 0; ___l4086487: for ( k=  r +  1; (1 > 0) ? ( k <=  4) : ( k >=  4);  k+=1) { if (QB.halted()) { return; } ___v6965815++;   if (___v6965815 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(crossShaded, [ k ,   c]).value  ==   1) {
         break ___l4086487;
      }
      if (QB.arrayValue(crossSol, [ k ,   c]).value  ==   v) {
         IsValidCrossRunDigit = Math.round(  0 );
         return IsValidCrossRunDigit;
      }
   } 
   IsValidCrossRunDigit = Math.round(  1 );
return IsValidCrossRunDigit;
}
async function sub_ClearCrossSumInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v6622765 = 0; ___l2726634: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6622765++;   if (___v6622765 % 100 == 0) { await QB.autoLimit(); }
      var ___v2678384 = 0; ___l8273606: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2678384++;   if (___v2678384 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(crossGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_InitOtherPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rowHas = 0;  /* INTEGER */ var colHas = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   if ( nonoSize < 5 |  nonoSize > 10) {
      nonoSize = Math.round(  5 );
   }
   var ___v4466548 = 0; ___l3267151: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v4466548++;   if (___v4466548 % 100 == 0) { await QB.autoLimit(); }
      rowHas = Math.round(  0 );
      var ___v1148406 = 0; ___l8846261: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v1148406++;   if (___v1148406 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.58) {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  1 );
            rowHas = Math.round(  1 );
         } else {
            QB.arrayValue(otherSol, [ r ,   c]).value = Math.round(  0 );
         }
      } 
      if ( rowHas ==   0) {
         QB.arrayValue(otherSol, [ r ,  (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1]).value = Math.round(  1 );
      }
   } 
   var ___v1580541 = 0; ___l9793118: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v1580541++;   if (___v1580541 % 100 == 0) { await QB.autoLimit(); }
      colHas = Math.round(  0 );
      var ___v3128446 = 0; ___l9928598: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v3128446++;   if (___v3128446 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
            colHas = Math.round(  1 );
         }
      } 
      if ( colHas ==   0) {
         QB.arrayValue(otherSol, [(QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 ,   c]).value = Math.round(  1 );
      }
   } 
   var ___v987816 = 0; ___l671845: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v987816++;   if (___v987816 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherRowClue, [ r]).value = (await func_BuildRowClue(  r));
   } 
   var ___v2076145 = 0; ___l8076403: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v2076145++;   if (___v2076145 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(otherColClue, [ c]).value = (await func_BuildColClue(  c));
   } 
   await sub_ClearOtherInputs();
}
async function func_BuildRowClue(r/*INTEGER*/) {
if (QB.halted()) { return; }; r = Math.round(r); 
var BuildRowClue = null;
/* implicit variables: */ 
   var c = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v57147 = 0; ___l6155408: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v57147++;   if (___v57147 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildRowClue =  outS;
return BuildRowClue;
}
async function func_BuildColClue(c/*INTEGER*/) {
if (QB.halted()) { return; }; c = Math.round(c); 
var BuildColClue = null;
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var runLen = 0;  /* INTEGER */ var outS = '';  /* STRING */ 
   outS = "";
   runLen = Math.round(  0 );
   var ___v560473 = 0; ___l6808352: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v560473++;   if (___v560473 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(otherSol, [ r ,   c]).value  ==   1) {
         runLen = Math.round(  runLen +  1 );
      } else if ( runLen > 0) {
         if ((QB.func_Len(  outS))  > 0) {
            outS =  outS + "-";
         }
         outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
         runLen = Math.round(  0 );
      }
   } 
   if ( runLen > 0) {
      if ((QB.func_Len(  outS))  > 0) {
         outS =  outS + "-";
      }
      outS =  outS + (QB.func__Trim( (QB.func_Str(  runLen))));
   }
   if ((QB.func_Len(  outS))  ==   0) {
      outS = "0";
   }
   BuildColClue =  outS;
return BuildColClue;
}
async function sub_ClearOtherInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v8159261 = 0; ___l9161897: for ( r=  1; (1 > 0) ? ( r <=  10) : ( r >=  10);  r+=1) { if (QB.halted()) { return; } ___v8159261++;   if (___v8159261 % 100 == 0) { await QB.autoLimit(); }
      var ___v9167978 = 0; ___l3637263: for ( c=  1; (1 > 0) ? ( c <=  10) : ( c >=  10);  c+=1) { if (QB.halted()) { return; } ___v9167978++;   if (___v9167978 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function sub_SaveSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   savedPoolCount = Math.round(  poolCount );
   var ___v6823089 = 0; ___l8556669: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v6823089++;   if (___v6823089 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(savedPool, [ i]).value = Math.round( QB.arrayValue(poolNums, [ i]).value );
   } 
   savedTarget = Math.round(  targetNum );
   savedHint =  hintText;
}
async function sub_RestoreSynthesisSnapshot() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   poolCount = Math.round(  savedPoolCount );
   var ___v7909034 = 0; ___l9601344: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v7909034++;   if (___v7909034 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(savedPool, [ i]).value );
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  savedTarget );
   hintText =  savedHint;
}
async function sub_GenerateVerified24() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var sol = '';  /* STRING */ 
   var ___v2392015 = 0; ___l4933596: for ( attempt=  1; (1 > 0) ? ( attempt <=  80) : ( attempt >=  80);  attempt+=1) { if (QB.halted()) { return; } ___v2392015++;   if (___v2392015 % 100 == 0) { await QB.autoLimit(); }
      var ___v124098 = 0; ___l1295444: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v124098++;   if (___v124098 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
      } 
      sol = (await func_Solve4ToTarget( QB.arrayValue(nums, [ 1]).value ,   QB.arrayValue(nums, [ 2]).value ,   QB.arrayValue(nums, [ 3]).value ,   QB.arrayValue(nums, [ 4]).value ,    24));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  4 );
         var ___v1180127 = 0; ___l8896316: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v1180127++;   if (___v1180127 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  24 );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 4 numbers once to make 24.";
         return;
      }
   } 
   poolCount = Math.round(  4 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  3 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  8 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  8 );
   var ___v8889951 = 0; ___l5402302: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v8889951++;   if (___v8889951 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  24 );
   hintText = "8 / (3 - 8 / 3)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 4 numbers once to make 24.";
}
async function sub_GenerateVerifiedCountdown() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var larges = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ var attempt = 0;  /* INTEGER */ 
   var p = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   QB.arrayValue(larges, [ 1]).value = Math.round(  25 );
   QB.arrayValue(larges, [ 2]).value = Math.round(  50 );
   QB.arrayValue(larges, [ 3]).value = Math.round(  75 );
   QB.arrayValue(larges, [ 4]).value = Math.round(  100 );
   var ___v7128463 = 0; ___l1839481: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v7128463++;   if (___v7128463 % 100 == 0) { await QB.autoLimit(); }
      var ___v5925952 = 0; ___l5723798: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v5925952++;   if (___v5925952 % 100 == 0) { await QB.autoLimit(); }
         j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
         t = Math.round( QB.arrayValue(larges, [ i]).value );
         QB.arrayValue(larges, [ i]).value = Math.round( QB.arrayValue(larges, [ j]).value );
         QB.arrayValue(larges, [ j]).value = Math.round(  t );
      } 
      var ___v1961267 = 0; ___l9230011: for ( i=  1; (1 > 0) ? ( i <=  2) : ( i >=  2);  i+=1) { if (QB.halted()) { return; } ___v1961267++;   if (___v1961267 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( QB.arrayValue(larges, [ i]).value );
      } 
      var ___v3000292 = 0; ___l2712201: for ( i=  3; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v3000292++;   if (___v3000292 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(p, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  10))  +  1 );
      } 
      tgt = Math.round( (await func_BuildCountdownTarget( p ,    sol)) );
      if ( tgt >=  101 &  tgt <=  999) {
         poolCount = Math.round(  6 );
         var ___v7842236 = 0; ___l6388341: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7842236++;   if (___v7842236 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(p, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Hit target using any subset of tiles.";
         return;
      }
   } 
   poolCount = Math.round(  6 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  100 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  75 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  6 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  4 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 6]).value = Math.round(  1 );
   var ___v5836235 = 0; ___l5501425: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v5836235++;   if (___v5836235 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  697 );
   hintText = "(100 + 75) * 4 - (6 / 2)";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Hit target using any subset of tiles.";
}
async function func_BuildCountdownTarget(p/*INTEGER*/,solOut/*STRING*/) {
if (QB.halted()) { return; }; 
var BuildCountdownTarget = null;
/* implicit variables: */ 
   var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ 
   var op1 = 0;  /* INTEGER */ var op2 = 0;  /* INTEGER */ var op3 = 0;  /* INTEGER */ 
   var v = 0;  /* DOUBLE */ var e1 = '';  /* STRING */ var e2 = '';  /* STRING */ var e3 = '';  /* STRING */ 
   a = Math.round( QB.arrayValue(p, [ 1]).value );
   b = Math.round( QB.arrayValue(p, [ 2]).value );
   c = Math.round( QB.arrayValue(p, [ 3]).value );
   d = Math.round( QB.arrayValue(p, [(QB.func_Int( QB.func_Rnd() *  3))  +  4]).value );
   op1 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op2 = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
   op3 = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   v = (await func_ApplyOp(  a,    b,    op1,    e1));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    c,    op2,    e2));
   if ( v < 0) {
      BuildCountdownTarget = Math.round(  0 );
      return BuildCountdownTarget;
   }
   v = (await func_ApplyOp(  v,    d,    op3,    e3));
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001 &  v >=  101 &  v <=  999) {
      solOut = "("  +  e1 + " "  + (await func_OpSym(  op2))  + " "  + (QB.func__Trim( (QB.func_Str(  c))))  + ") "  + (await func_OpSym(  op3))  + " "  + (QB.func__Trim( (QB.func_Str(  d))));
      BuildCountdownTarget = Math.round( (QB.func_Int(  v +  0.5)) );
   } else {
      BuildCountdownTarget = Math.round(  0 );
   }
return BuildCountdownTarget;
}
async function func_ApplyOp(x/*DOUBLE*/,y/*DOUBLE*/,op/*INTEGER*/,desc/*STRING*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var ApplyOp = null;
/* implicit variables: */ 
   ___v2530768: { var ___v6769670 =  op; 
      if (___v6769670 ==  1) {___v6438269: { 
      ApplyOp =  x +  y;
      desc = (await func_FormatNum(  x))  + "+"  + (await func_FormatNum(  y));
      } } else if (___v6769670 ==  2) {___v518378: { 
      ApplyOp =  x -  y;
      desc = (await func_FormatNum(  x))  + "-"  + (await func_FormatNum(  y));
      } } else if (___v6769670 ==  3) {___v2745214: { 
      ApplyOp =  x *  y;
      desc = (await func_FormatNum(  x))  + "*"  + (await func_FormatNum(  y));
      } } else { ___v7038217: { 
      if ((QB.func_Abs(  y))  < 0.0001) {
         ApplyOp =  -  1;
      } else {
         ApplyOp =  x /  y;
         desc = (await func_FormatNum(  x))  + "/"  + (await func_FormatNum(  y));
      }
    }  } } 
return ApplyOp;
}
async function func_OpSym(op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var OpSym = null;
/* implicit variables: */ 
   ___v2398893: { var ___v8113677 =  op; 
      if (___v8113677 ==  1) {___v8883455: { 
      OpSym = "+";
      } } else if (___v8113677 ==  2) {___v5784137: { 
      OpSym = "-";
      } } else if (___v8113677 ==  3) {___v2893981: { 
      OpSym = "*";
      } } else { ___v7503780: { 
      OpSym = "/";
    }  } } 
return OpSym;
}
async function sub_GenerateVerifiedKrypto() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var nums = QB.initArray([{l: 1,u: 5}], 0);  /* INTEGER */ var tgt = 0;  /* INTEGER */ var sol = '';  /* STRING */ 
   var vals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var ___v9252539 = 0; ___l7731391: for ( attempt=  1; (1 > 0) ? ( attempt <=  40) : ( attempt >=  40);  attempt+=1) { if (QB.halted()) { return; } ___v9252539++;   if (___v9252539 % 100 == 0) { await QB.autoLimit(); }
      var ___v6439120 = 0; ___l4952156: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v6439120++;   if (___v6439120 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(nums, [ i]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  14))  +  1 );
         QB.arrayValue(vals, [ i]).value = QB.arrayValue(nums, [ i]).value;
         QB.arrayValue(exprs, [ i]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(nums, [ i]).value))));
      } 
      tgt = Math.round( (QB.func_Int( QB.func_Rnd() *  23))  +  3 );
      sol = (await func_FindExprRecursive( vals ,   exprs ,    5,    tgt));
      if ((QB.func_Len(  sol))  > 0) {
         poolCount = Math.round(  5 );
         var ___v9148133 = 0; ___l8095782: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v9148133++;   if (___v9148133 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(poolNums, [ i]).value = Math.round( QB.arrayValue(nums, [ i]).value );
            QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
         } 
         targetNum = Math.round(  tgt );
         hintText =  sol;
         await sub_SaveSynthesisSnapshot();
         statusMsg = "Use all 5 cards once to match target.";
         return;
      }
   } 
   poolCount = Math.round(  5 );
   QB.arrayValue(poolNums, [ 1]).value = Math.round(  2 );
   QB.arrayValue(poolNums, [ 2]).value = Math.round(  5 );
   QB.arrayValue(poolNums, [ 3]).value = Math.round(  7 );
   QB.arrayValue(poolNums, [ 4]).value = Math.round(  11 );
   QB.arrayValue(poolNums, [ 5]).value = Math.round(  14 );
   var ___v797318 = 0; ___l4799065: for ( i=  1; (1 > 0) ? ( i <=  5) : ( i >=  5);  i+=1) { if (QB.halted()) { return; } ___v797318++;   if (___v797318 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
   targetNum = Math.round(  19 );
   hintText = "(14 / 7) * 5 + 11 - 2";
   await sub_SaveSynthesisSnapshot();
   statusMsg = "Use all 5 cards once to match target.";
}
async function sub_GenerateVerifiedMathler() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var attempt = 0;  /* INTEGER */ var a = 0;  /* INTEGER */ var b = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var eq = '';  /* STRING */ var errF = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ 
   var ___v6052585 = 0; ___l5824409: for ( attempt=  1; (1 > 0) ? ( attempt <=  60) : ( attempt >=  60);  attempt+=1) { if (QB.halted()) { return; } ___v6052585++;   if (___v6052585 % 100 == 0) { await QB.autoLimit(); }
      op = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      ___v2063361: { var ___v6314713 =  op; 
         if (___v6314713 ==  1) {___v7087315: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "-"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v6314713 ==  2) {___v9580762: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  7))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "*"  + (QB.func__Trim( (QB.func_Str(  b))))  + "+"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else if (___v6314713 ==  3) {___v6279497: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  18))  +  10 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "+"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
         } } else { ___v3021063: { 
         a = Math.round( (QB.func_Int( QB.func_Rnd() *  19))  +  12 );
         b = Math.round( (QB.func_Int( QB.func_Rnd() *  8))  +  2 );
         c = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  2 );
         eq = (QB.func__Trim( (QB.func_Str(  a))))  + "-"  + (QB.func__Trim( (QB.func_Str(  b))))  + "/"  + (QB.func__Trim( (QB.func_Str(  c))));
       }  } } 
      if ((QB.func_Len(  eq))  ==   6) {
         valRes = (await func_EvalExpression(  eq,    errF));
         if ( errF ==   0 & (QB.func_Abs(  valRes - (QB.func_Int(  valRes +  0.5))))  < 0.0001 &  valRes >=  1 &  valRes <=  99) {
            savedMathSecret =  eq;
            savedMathTarget = Math.round( (QB.func_Int(  valRes +  0.5)) );
            await sub_ResetMathlerBoard(  eq,    savedMathTarget);
            statusMsg = "Find 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
            return;
         }
      }
   } 
   savedMathSecret = "21-6/2";
   savedMathTarget = Math.round(  18 );
   await sub_ResetMathlerBoard(  savedMathSecret,    savedMathTarget);
   statusMsg = "Find 6-char equation = 18";
}
async function sub_ResetMathlerBoard(sec/*STRING*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; tgt = Math.round(tgt); 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   mathlerSecret =  sec;
   mathlerTarget = Math.round(  tgt );
   mathlerCurRow = Math.round(  1 );
   mathlerOver = Math.round(  0 );
   mathlerWon = Math.round(  0 );
   var ___v1036987 = 0; ___l4158059: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v1036987++;   if (___v1036987 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerGuesses, [ r]).value = "";
      var ___v1659313 = 0; ___l6405451: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v1659313++;   if (___v1659313 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(mathlerMarks, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
}
async function func_Solve4ToTarget(n1/*INTEGER*/,n2/*INTEGER*/,n3/*INTEGER*/,n4/*INTEGER*/,tgt/*INTEGER*/) {
if (QB.halted()) { return; }; n1 = Math.round(n1); n2 = Math.round(n2); n3 = Math.round(n3); n4 = Math.round(n4); tgt = Math.round(tgt); 
var Solve4ToTarget = null;
/* implicit variables: */ 
   var vals = QB.initArray([{l: 1,u: 4}], 0);  /* DOUBLE */ var exprs = QB.initArray([{l: 1,u: 4}], '');  /* STRING */ 
   QB.arrayValue(vals, [ 1]).value =  n1;
   QB.arrayValue(exprs, [ 1]).value = (QB.func__Trim( (QB.func_Str(  n1))));
   QB.arrayValue(vals, [ 2]).value =  n2;
   QB.arrayValue(exprs, [ 2]).value = (QB.func__Trim( (QB.func_Str(  n2))));
   QB.arrayValue(vals, [ 3]).value =  n3;
   QB.arrayValue(exprs, [ 3]).value = (QB.func__Trim( (QB.func_Str(  n3))));
   QB.arrayValue(vals, [ 4]).value =  n4;
   QB.arrayValue(exprs, [ 4]).value = (QB.func__Trim( (QB.func_Str(  n4))));
   Solve4ToTarget = (await func_FindExprRecursive( vals ,   exprs ,    4,    tgt));
return Solve4ToTarget;
}
async function func_FindExprRecursive(vals/*DOUBLE*/,exprs/*STRING*/,cnt/*INTEGER*/,tgt/*DOUBLE*/) {
if (QB.halted()) { return; }; cnt = Math.round(cnt); 
var FindExprRecursive = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ var op = 0;  /* INTEGER */ 
   var nextVals = QB.initArray([{l: 1,u: 5}], 0);  /* DOUBLE */ var nextExprs = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ 
   var resVal = 0;  /* DOUBLE */ var resExpr = '';  /* STRING */ var subSol = '';  /* STRING */ 
   var aStr = '';  /* STRING */ var bStr = '';  /* STRING */ 
   if ( cnt ==   1) {
      if ((QB.func_Abs( QB.arrayValue(vals, [ 1]).value  -  tgt))  < 0.0001) {
         FindExprRecursive = QB.arrayValue(exprs, [ 1]).value;
      } else {
         FindExprRecursive = "";
      }
      return FindExprRecursive;
   }
   var ___v8571284 = 0; ___l3694966: for ( i=  1; (1 > 0) ? ( i <=  cnt) : ( i >=  cnt);  i+=1) { if (QB.halted()) { return; } ___v8571284++;   if (___v8571284 % 100 == 0) { await QB.autoLimit(); }
      var ___v7578334 = 0; ___l7867503: for ( j=  1; (1 > 0) ? ( j <=  cnt) : ( j >=  cnt);  j+=1) { if (QB.halted()) { return; } ___v7578334++;   if (___v7578334 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   j) {
            idx = Math.round(  0 );
            var ___v4835629 = 0; ___l7522379: for ( k=  1; (1 > 0) ? ( k <=  cnt) : ( k >=  cnt);  k+=1) { if (QB.halted()) { return; } ___v4835629++;   if (___v4835629 % 100 == 0) { await QB.autoLimit(); }
               if ( k !=   i &  k !=   j) {
                  idx = Math.round(  idx +  1 );
                  QB.arrayValue(nextVals, [ idx]).value = QB.arrayValue(vals, [ k]).value;
                  QB.arrayValue(nextExprs, [ idx]).value = QB.arrayValue(exprs, [ k]).value;
               }
            } 
            if ((QB.func_InStr( QB.arrayValue(exprs, [ i]).value ,   " "))  > 0) {
               aStr = "("  + QB.arrayValue(exprs, [ i]).value  + ")";
            } else {
               aStr = QB.arrayValue(exprs, [ i]).value;
            }
            if ((QB.func_InStr( QB.arrayValue(exprs, [ j]).value ,   " "))  > 0) {
               bStr = "("  + QB.arrayValue(exprs, [ j]).value  + ")";
            } else {
               bStr = QB.arrayValue(exprs, [ j]).value;
            }
            var ___v895921 = 0; ___l8334720: for ( op=  1; (1 > 0) ? ( op <=  4) : ( op >=  4);  op+=1) { if (QB.halted()) { return; } ___v895921++;   if (___v895921 % 100 == 0) { await QB.autoLimit(); }
               if (( op ==   1 |  op ==   3)  &  i > j) {
               } else {
                  resVal = (await func_EvalPair( QB.arrayValue(vals, [ i]).value ,   QB.arrayValue(vals, [ j]).value ,    op));
                  if ( resVal > - 99999) {
                     resExpr =  aStr + " "  + (await func_OpSym(  op))  + " "  +  bStr;
                     QB.arrayValue(nextVals, [ cnt -  1]).value =  resVal;
                     QB.arrayValue(nextExprs, [ cnt -  1]).value =  resExpr;
                     subSol = (await func_FindExprRecursive( nextVals ,   nextExprs ,    cnt -  1,    tgt));
                     if ((QB.func_Len(  subSol))  > 0) {
                        FindExprRecursive =  subSol;
                        return FindExprRecursive;
                     }
                  }
               }
            } 
         }
      } 
   } 
   FindExprRecursive = "";
return FindExprRecursive;
}
async function func_EvalPair(a/*DOUBLE*/,b/*DOUBLE*/,op/*INTEGER*/) {
if (QB.halted()) { return; }; op = Math.round(op); 
var EvalPair = null;
/* implicit variables: */ 
   ___v7140205: { var ___v5911902 =  op; 
      if (___v5911902 ==  1) {___v1501560: { 
      EvalPair =  a +  b;
      } } else if (___v5911902 ==  2) {___v3653702: { 
      EvalPair =  a -  b;
      } } else if (___v5911902 ==  3) {___v3363658: { 
      EvalPair =  a *  b;
      } } else { ___v109644: { 
      if ((QB.func_Abs(  b))  < 0.0001) {
         EvalPair =  -  100000;
      } else {
         EvalPair =  a /  b;
      }
    }  } } 
return EvalPair;
}
async function func_ExtractFirstStep(sol/*STRING*/) {
if (QB.halted()) { return; }; 
var ExtractFirstStep = null;
/* implicit variables: */ 
   var openPos = 0;  /* INTEGER */ var closePos = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var chunk = '';  /* STRING */ var errF = 0;  /* INTEGER */ var v = 0;  /* DOUBLE */ 
   openPos = Math.round(  0 );
   closePos = Math.round(  0 );
   var ___v3723379 = 0; ___l9119121: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v3723379++;   if (___v3723379 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Mid(  sol,    i,    1))  ==  "(" ) {
         openPos = Math.round(  i );
      } else if ((QB.func_Mid(  sol,    i,    1))  ==  ")"  &  openPos > 0) {
         closePos = Math.round(  i );
         break ___l9119121;
      }
   } 
   if ( openPos > 0 &  closePos > openPos) {
      chunk = (QB.func_Mid(  sol,    openPos +  1,    closePos -  openPos -  1));
   } else {
      var spCount = 0;  /* INTEGER */ var cutPos = 0;  /* INTEGER */ 
      spCount = Math.round(  0 );
      cutPos = Math.round( (QB.func_Len(  sol)) );
      var ___v839283 = 0; ___l6887534: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sol))) : ( i >= (QB.func_Len(  sol)));  i+=1) { if (QB.halted()) { return; } ___v839283++;   if (___v839283 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  sol,    i,    1))  ==  " " ) {
            spCount = Math.round(  spCount +  1 );
            if ( spCount ==   3) {
               cutPos = Math.round(  i -  1 );
               break ___l6887534;
            }
         }
      } 
      chunk = (QB.func_Left(  sol,    cutPos));
   }
   v = (await func_EvalExpression(  chunk,    errF));
   if ( errF ==   0) {
      ExtractFirstStep =  chunk + " = "  + (await func_FormatNum(  v));
   } else {
      ExtractFirstStep =  chunk;
   }
return ExtractFirstStep;
}
async function sub_HandleClick(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var idx = 0;  /* INTEGER */ var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var p = 0;  /* INTEGER */ 
   var pageSize = 0;  /* INTEGER */ var maxPage = 0;  /* INTEGER */ 
   var hPickRow = 0;  /* INTEGER */ var hIdx = 0;  /* INTEGER */ var hCell = 0;  /* INTEGER */ var hLine = '';  /* STRING */ 
   var openParens = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ 
   ___v1212987: { var ___v5526394 =  act; 
      if (___v5526394 == "PAGE") {___v6784435: { 
      modePage = Math.round( ( modePage +  1)  %  4 );
      if ( modePage ==   3) {
         await sub_SetupMode(  13,    0);
      } else if ( appMode ==   13) {
         await sub_SetupMode(  1,    0);
      }
      await sub_QueueTone(  500,    35);
      } } else if (___v5526394 == "MODE") {___v6551414: { 
      await sub_QueueTone(  520,    45);
      await sub_SetupMode( (QB.func_Val(  prm)) ,    0);
      } } else if (___v5526394 == "SOUND") {___v4681508: { 
      soundMuted = Math.round(  1 -  soundMuted );
      } } else if (___v5526394 == "RETRY_TOGGLE") {___v7373134: { 
      retryOnFail = Math.round(  1 -  retryOnFail );
      statusIsError = Math.round(  0 );
      if ( retryOnFail ==   1) {
         statusMsg = "Fail mode: RETRY same puzzle.";
      } else {
         statusMsg = "Fail mode: NEW puzzle on miss.";
      }
      } } else if (___v5526394 == "NEW") {___v9927529: { 
      await sub_QueueTone(  620,    50);
      await sub_SetupMode(  appMode,    0);
      } } else if (___v5526394 == "HINT") {___v4751527: { 
      statusIsError = Math.round(  0 );
      if ( appMode ==   4) {
         if ( mathlerOver ==   1) {
            return;
         }
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    2));
            statusMsg = "Hint 1: filled first 2 (HNT=more)";
            await sub_QueueTone(  640,    35);
         } else if ( hintStage ==   1) {
            hintStage = Math.round(  2 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left(  mathlerSecret,    4));
            statusMsg = "Hint 2: filled first 4 (HNT=full)";
            await sub_QueueTone(  700,    35);
         } else {
            hintStage = Math.round(  3 );
            QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value =  mathlerSecret;
            statusMsg = "Hint 3: "  +  mathlerSecret + " (tap SUBMIT)";
            await sub_QueueTone(  760,    45);
         }
      } else if ( appMode ==   5) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v6003259 = 0; ___l9692983: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v6003259++;   if (___v6003259 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(cageGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(cageGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   6) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v5884571 = 0; ___l5543500: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v5884571++;   if (___v5884571 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               if (QB.arrayValue(crossShaded, [ hIdx ,   hCell]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value );
                  QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hIdx ,   hCell]).value))));
               }
            } else {
               if (QB.arrayValue(crossShaded, [ hCell ,   hIdx]).value  ==   1) {
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(crossGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value );
                  QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossSol, [ hCell ,   hIdx]).value))));
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   7) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  nonoSize))  +  1 );
         hLine = "";
         var ___v7357880 = 0; ___l4850981: for ( hCell=  1; (1 > 0) ? ( hCell <=  nonoSize) : ( hCell >=  nonoSize);  hCell+=1) { if (QB.halted()) { return; } ___v7357880++;   if (___v7357880 % 100 == 0) { await QB.autoLimit(); }
            if ( hPickRow) {
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hIdx ,   hCell]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hIdx ,   hCell]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            } else {
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               if (QB.arrayValue(otherSol, [ hCell ,   hIdx]).value  ==   1) {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  1 );
                  hLine =  hLine + "#";
               } else {
                  QB.arrayValue(otherGrid, [ hCell ,   hIdx]).value = Math.round(  2 );
                  hLine =  hLine + "X";
               }
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   8) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
         hLine = "";
         var ___v8491194 = 0; ___l3493798: for ( hCell=  1; (1 > 0) ? ( hCell <=  3) : ( hCell >=  3);  hCell+=1) { if (QB.halted()) { return; } ___v8491194++;   if (___v8491194 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(magicGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(magicGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   9) {
         hintStage = Math.round(  hintStage +  1 );
         hPickRow = Math.round( (QB.func_Rnd() < 0.5) );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v4552840 = 0; ___l158553: for ( hCell=  1; (1 > 0) ? ( hCell <=  4) : ( hCell >=  4);  hCell+=1) { if (QB.halted()) { return; } ___v4552840++;   if (___v4552840 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            if ( hPickRow) {
               QB.arrayValue(futoGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value );
               QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hIdx ,   hCell]).value))));
            } else {
               QB.arrayValue(futoGrid, [ hCell ,   hIdx]).value = Math.round( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value );
               QB.arrayValue(cellLocked, [ hCell ,   hIdx]).value = Math.round(  1 );
               hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoSol, [ hCell ,   hIdx]).value))));
            }
         } 
         if ( hPickRow) {
            statusMsg = "R"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         } else {
            statusMsg = "C"  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
         }
      } else if ( appMode ==   10) {
         hintStage = Math.round(  hintStage +  1 );
         hIdx = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
         hLine = "";
         var ___v6863999 = 0; ___l5055891: for ( hCell=  1; (1 > 0) ? ( hCell <=  hIdx) : ( hCell >=  hIdx);  hCell+=1) { if (QB.halted()) { return; } ___v6863999++;   if (___v6863999 % 100 == 0) { await QB.autoLimit(); }
            if ( hCell > 1) {
               hLine =  hLine + ",";
            }
            QB.arrayValue(pyrGrid, [ hIdx ,   hCell]).value = Math.round( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value );
            QB.arrayValue(cellLocked, [ hIdx ,   hCell]).value = Math.round(  1 );
            hLine =  hLine + (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrSol, [ hIdx ,   hCell]).value))));
         } 
         statusMsg = "Row "  + (QB.func__Trim( (QB.func_Str(  hIdx))))  + ": "  +  hLine;
      } else if ( appMode ==   11) {
         hintStage = Math.round(  hintStage +  1 );
         var remVal = 0;  /* LONG */ var dTry = 0;  /* INTEGER */ var curP = 0;  /* LONG */ 
         curP = Math.round(  1 );
         var ___v2471563 = 0; ___l8362891: for ( hCell=  1; (1 > 0) ? ( hCell <=  primeCount) : ( hCell >=  primeCount);  hCell+=1) { if (QB.halted()) { return; } ___v2471563++;   if (___v2471563 % 100 == 0) { await QB.autoLimit(); }
            curP = Math.round(  curP * QB.arrayValue(primeFactors, [ hCell]).value );
         } 
         if (( primeTarget %  curP)  ==   0 &  curP < primeTarget) {
            remVal = Math.round(   QB.func_Fix(QB.func_Cint(primeTarget ) / QB.func_Cint(   curP)) );
         } else {
            await sub_ClearPrimeInputs();
            remVal = Math.round(  primeTarget );
         }
         var ___v1203792 = 0; ___l6204508: for ( dTry=  2; (1 > 0) ? ( dTry <=  23) : ( dTry >=  23);  dTry+=1) { if (QB.halted()) { return; } ___v1203792++;   if (___v1203792 % 100 == 0) { await QB.autoLimit(); }
            if (( remVal %  dTry)  ==   0) {
               if ( primeCount < 12) {
                  primeCount = Math.round(  primeCount +  1 );
                  QB.arrayValue(primeFactors, [ primeCount]).value = Math.round(  dTry );
               }
               statusMsg = "Added prime factor: "  + (QB.func__Trim( (QB.func_Str(  dTry))));
               break ___l6204508;
            }
         } 
      } else if ( appMode ==   12) {
         statusMsg = "REVEAL: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
         p250Streak = Math.round(  0 );
         p250Input = "";
         if ( p250Index < 250) {
            p250Index = Math.round(  p250Index +  1 );
         }
         await sub_QueueTone(  520,    45);
      } else if ( appMode ==   13) {
         statusMsg = "HINT: "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
         await sub_QueueTone(  520,    45);
      } else {
         if ( hintStage ==   0) {
            hintStage = Math.round(  1 );
            statusMsg = "Step 1: "  + (await func_ExtractFirstStep(  hintText))  + " (HINT=all)";
         } else {
            hintStage = Math.round(  2 );
            statusMsg = "FULL: "  +  hintText;
         }
      }
      } } else if (___v5526394 == "POOL") {___v4486579: { 
      if ( roundSolved ==   1) {
         return;
      }
      idx = Math.round( (QB.func_Val(  prm)) );
      if ( idx >=  1 &  idx <=  poolCount) {
         if (QB.arrayValue(poolUsed, [ idx]).value  ==   0 &  exprLen < 20) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Tap an operator before next number.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
            QB.arrayValue(poolUsed, [ idx]).value = Math.round(  1 );
            exprLen = Math.round(  exprLen +  1 );
            QB.arrayValue(exprTokens, [ exprLen]).value = (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ idx]).value))));
            QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  1 );
            QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  idx );
            statusIsError = Math.round(  0 );
            await sub_RebuildExprString();
            await sub_QueueTone(  680,    35);
         }
      }
      } } else if (___v5526394 == "OP") {___v9171299: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen < 20) {
         if ( prm ==  "(" ) {
            if ( exprLen > 0) {
               if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
                  statusIsError = Math.round(  1 );
                  statusMsg = "Add an operator before '('.";
                  await sub_QueueTone(  220,    90);
                  return;
               }
            }
         } else if ( prm ==  ")" ) {
            openParens = Math.round(  0 );
            var ___v275831 = 0; ___l3392897: for ( k=  1; (1 > 0) ? ( k <=  exprLen) : ( k >=  exprLen);  k+=1) { if (QB.halted()) { return; } ___v275831++;   if (___v275831 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  "(" ) {
                  openParens = Math.round(  openParens +  1 );
               }
               if (QB.arrayValue(exprTokens, [ k]).value  ==  ")" ) {
                  openParens = Math.round(  openParens -  1 );
               }
            } 
            if ( openParens <=  0 |  exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "No open '(' to close.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Close ')' after a number.";
               await sub_QueueTone(  220,    90);
               return;
            }
         } else {
            if ( exprLen ==   0) {
               statusIsError = Math.round(  1 );
               statusMsg = "Start with a number or '('.";
               await sub_QueueTone(  220,    90);
               return;
            }
            if (QB.arrayValue(exprTokKind, [ exprLen]).value  !=   1 & QB.arrayValue(exprTokens, [ exprLen]).value  !=  ")" ) {
               statusIsError = Math.round(  1 );
               statusMsg = "Cannot stack operators.";
               await sub_QueueTone(  220,    90);
               return;
            }
         }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value =  prm;
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         statusIsError = Math.round(  0 );
         await sub_RebuildExprString();
         await sub_QueueTone(  580,    35);
      }
      } } else if (___v5526394 == "BKSP") {___v7858841: { 
      if ( roundSolved ==   1) {
         return;
      }
      if ( exprLen > 0) {
         if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1) {
            QB.arrayValue(poolUsed, [QB.arrayValue(exprTokPool, [ exprLen]).value]).value = Math.round(  0 );
         }
         exprLen = Math.round(  exprLen -  1 );
         await sub_RebuildExprString();
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v5526394 == "CLR") {___v9789377: { 
      if ( roundSolved ==   1) {
         return;
      }
      await sub_ClearExpression();
      await sub_QueueTone(  340,    45);
      } } else if (___v5526394 == "CHECK") {___v1834071: { 
      if ( roundSolved ==   1) {
         await sub_SetupMode(  appMode,    0);
      } else {
         await sub_CheckSynthesisAnswer();
      }
      } } else if (___v5526394 == "MKEY") {___v6566079: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  < 6) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value  +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v5526394 == "MBKSP") {___v6646790: { 
      if ( mathlerOver ==   1) {
         return;
      }
      if ((QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  > 0) {
         QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value = (QB.func_Left( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value ,   (QB.func_Len( QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v5526394 == "MSUBMIT") {___v2949456: { 
      if ( mathlerOver ==   1) {
         await sub_SetupMode(  4,    retryOnFail);
      } else {
         await sub_SubmitMathlerGuess();
      }
      } } else if (___v5526394 == "CAGE_SEL") {___v6282058: { 
      p = Math.round( (QB.func_Val(  prm)) );
      cageSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cageSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v5526394 == "CAGE_NUM") {___v3937449: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "CAGE_CLR") {___v4886681: { 
      if (QB.arrayValue(cellLocked, [ cageSelR ,   cageSelC]).value  ==   0) {
         QB.arrayValue(cageGrid, [ cageSelR ,   cageSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "CAGE_CHK") {___v9667770: { 
      await sub_VerifyCageSolution();
      } } else if (___v5526394 == "CROSS_SEL") {___v4313152: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      c = Math.round(  p %  10 );
      if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
         crossSelR = Math.round(  r );
         crossSelC = Math.round(  c );
         await sub_QueueTone(  640,    25);
      }
      } } else if (___v5526394 == "CROSS_NUM") {___v7786062: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "CROSS_CLR") {___v2015161: { 
      if (QB.arrayValue(crossShaded, [ crossSelR ,   crossSelC]).value  ==   0 & QB.arrayValue(cellLocked, [ crossSelR ,   crossSelC]).value  ==   0) {
         QB.arrayValue(crossGrid, [ crossSelR ,   crossSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "CROSS_CHK") {___v4759382: { 
      await sub_VerifyCrossSumSolution();
      } } else if (___v5526394 == "OTHER_CELL") {___v2107163: { 
      p = Math.round( (QB.func_Val(  prm)) );
      r = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) );
      c = Math.round(  p %  100 );
      if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
         QB.arrayValue(otherGrid, [ r ,   c]).value = Math.round( (QB.arrayValue(otherGrid, [ r ,   c]).value  +  1)  %  3 );
         await sub_QueueTone(  660,    25);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Hint cell is locked.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "OTHER_CHK") {___v7697487: { 
      await sub_VerifyOtherSolution();
      } } else if (___v5526394 == "NONO_SIZE") {___v4900514: { 
      nonoSize = Math.round(  nonoSize +  1 );
      if ( nonoSize > 10) {
         nonoSize = Math.round(  5 );
      }
      await sub_InitOtherPuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "NONOGRAM "  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + ": match clues.";
      await sub_QueueTone(  580,    35);
      } } else if (___v5526394 == "MAGIC_SEL") {___v744435: { 
      p = Math.round( (QB.func_Val(  prm)) );
      magicSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      magicSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v5526394 == "MAGIC_NUM") {___v2728665: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "MAGIC_CLR") {___v2602999: { 
      if (QB.arrayValue(cellLocked, [ magicSelR ,   magicSelC]).value  ==   0) {
         QB.arrayValue(magicGrid, [ magicSelR ,   magicSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "MAGIC_CHK") {___v2373919: { 
      await sub_VerifyMagicSolution();
      } } else if (___v5526394 == "FUTO_SEL") {___v4254397: { 
      p = Math.round( (QB.func_Val(  prm)) );
      futoSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      futoSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v5526394 == "FUTO_NUM") {___v6908250: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "FUTO_CLR") {___v8435826: { 
      if (QB.arrayValue(cellLocked, [ futoSelR ,   futoSelC]).value  ==   0) {
         QB.arrayValue(futoGrid, [ futoSelR ,   futoSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked cell cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "FUTO_CHK") {___v2260692: { 
      await sub_VerifyFutoSolution();
      } } else if (___v5526394 == "PYR_SEL") {___v4938318: { 
      p = Math.round( (QB.func_Val(  prm)) );
      pyrSelR = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      pyrSelC = Math.round(  p %  10 );
      await sub_QueueTone(  640,    25);
      } } else if (___v5526394 == "PYR_SET") {___v6323774: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  700,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "PYR_ADJ") {___v8287399: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round( QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  + (QB.func_Val(  prm)) );
         if (QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value  < 0) {
            QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         }
         await sub_QueueTone(  680,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be changed.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "PYR_CLR") {___v911540: { 
      if (QB.arrayValue(cellLocked, [ pyrSelR ,   pyrSelC]).value  ==   0) {
         QB.arrayValue(pyrGrid, [ pyrSelR ,   pyrSelC]).value = Math.round(  0 );
         await sub_QueueTone(  380,    30);
      } else {
         statusIsError = Math.round(  1 );
         statusMsg = "Locked brick cannot be cleared.";
         await sub_QueueTone(  220,    70);
      }
      } } else if (___v5526394 == "PYR_CHK") {___v6869072: { 
      await sub_VerifyPyramidSolution();
      } } else if (___v5526394 == "PRIME_FAC") {___v9381610: { 
      primeFactorGoal = Math.round(  primeFactorGoal +  1 );
      if ( primeFactorGoal > 6) {
         primeFactorGoal = Math.round(  3 );
      }
      await sub_InitPrimePuzzle();
      statusIsError = Math.round(  0 );
      statusMsg = "Primes: factor into "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes.";
      await sub_QueueTone(  580,    35);
      } } else if (___v5526394 == "PRIME_ADD") {___v5063601: { 
      if ( primeCount < 12) {
         primeCount = Math.round(  primeCount +  1 );
         QB.arrayValue(primeFactors, [ primeCount]).value = Math.round( (QB.func_Val(  prm)) );
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v5526394 == "PRIME_BKSP") {___v5233814: { 
      if ( primeCount > 0) {
         primeCount = Math.round(  primeCount -  1 );
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v5526394 == "PRIME_CLR") {___v2449614: { 
      await sub_ClearPrimeInputs();
      await sub_QueueTone(  340,    45);
      } } else if (___v5526394 == "PRIME_CHK") {___v9497893: { 
      await sub_VerifyPrimeSolution();
      } } else if (___v5526394 == "P250_DIG") {___v6641018: { 
      if ((QB.func_Len(  p250Input))  < 4) {
         p250Input =  p250Input +  prm;
         await sub_QueueTone(  680,    35);
      }
      } } else if (___v5526394 == "P250_BKSP") {___v7222752: { 
      if ((QB.func_Len(  p250Input))  > 0) {
         p250Input = (QB.func_Left(  p250Input,   (QB.func_Len(  p250Input))  -  1));
         await sub_QueueTone(  400,    35);
      }
      } } else if (___v5526394 == "P250_REV") {___v8819226: { 
      statusIsError = Math.round(  0 );
      statusMsg = "REVEALED: #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index]).value))));
      p250Streak = Math.round(  0 );
      p250Input = "";
      if ( p250Index < 250) {
         p250Index = Math.round(  p250Index +  1 );
      }
      await sub_QueueTone(  520,    45);
      } } else if (___v5526394 == "P250_RST") {___v5879779: { 
      await sub_InitPrime250Mode();
      statusIsError = Math.round(  0 );
      statusMsg = "Reset to Prime #1 (enter 2).";
      await sub_QueueTone(  440,    40);
      } } else if (___v5526394 == "P250_CHK") {___v3523192: { 
      await sub_VerifyPrime250Entry();
      } } else if (___v5526394 == "P250_LIST_OPEN") {___v992734: { 
      p250ListOpen = Math.round(  1 );
      p250ListPage = Math.round(  QB.func_Fix(QB.func_Cint(( p250Index -  1)  ) / QB.func_Cint(   50)) );
      await sub_QueueTone(  600,    35);
      } } else if (___v5526394 == "P250_LIST_PREV") {___v6759769: { 
      if ( p250ListPage > 0) {
         p250ListPage = Math.round(  p250ListPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v5526394 == "P250_LIST_NEXT") {___v6806687: { 
      if ( p250ListPage < 4) {
         p250ListPage = Math.round(  p250ListPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v5526394 == "P250_LIST_CLOSE") {___v8996866: { 
      p250ListOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
      } } else if (___v5526394 == "BMB_PAUSE") {___v2308530: { 
      bPaused = Math.round(  1 -  bPaused );
      statusIsError = Math.round(  0 );
      if ( bPaused ==   1) {
         statusMsg = "Bomber PAUSED.";
      } else {
         statusMsg = "Bomber RESUMED.";
      }
      await sub_QueueTone(  520,    35);
      } } else if (___v5526394 == "BMB_SPD_DN") {___v2101930: { 
      bBombSpeed =  bBombSpeed -  0.10;
      if ( bBombSpeed < 0.10) {
         bBombSpeed =  0.10;
      }
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%";
      await sub_QueueTone(  460,    30);
      } } else if (___v5526394 == "BMB_SPD_UP") {___v5411549: { 
      bBombSpeed =  bBombSpeed +  0.10;
      if ( bBombSpeed > 0.55) {
         bBombSpeed =  0.55;
      }
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%";
      await sub_QueueTone(  660,    30);
      } } else if (___v5526394 == "BMB_SPD_RST") {___v1788235: { 
      bBombSpeed =  0.10;
      statusIsError = Math.round(  0 );
      statusMsg = "Bomb speed reset to 10%.";
      await sub_QueueTone(  500,    35);
      } } else if (___v5526394 == "BMB_SUB") {___v616552: { 
      bSubMode = Math.round(  1 -  bSubMode );
      bEditField = Math.round(  0 );
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      statusIsError = Math.round(  0 );
      if ( bSubMode ==   0) {
         statusMsg = "Product mode: A x B";
      } else {
         statusMsg = "Roots mode: "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "-root";
      }
      await sub_QueueTone(  580,    35);
      } } else if (___v5526394 == "BMB_REPLAY") {___v9631478: { 
      bReplayFails = Math.round(  1 -  bReplayFails );
      bPaused = Math.round(  0 );
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  560,    35);
      } } else if (___v5526394 == "BMB_RNGMODE") {___v7962068: { 
      bProdRangeMode = Math.round(  1 -  bProdRangeMode );
      bEditField = Math.round(  0 );
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  560,    35);
      } } else if (___v5526394 == "BMB_SEL0") {___v1219199: { 
      bEditField = Math.round(  0 );
      await sub_QueueTone(  620,    25);
      } } else if (___v5526394 == "BMB_SEL1") {___v3576102: { 
      bEditField = Math.round(  1 );
      await sub_QueueTone(  620,    25);
      } } else if (___v5526394 == "BMB_ROOT_CYC") {___v9495505: { 
      bRootDeg = Math.round(  bRootDeg +  1 );
      if ( bRootDeg > 9) {
         bRootDeg = Math.round(  2 );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      statusIsError = Math.round(  0 );
      statusMsg = "Root: "  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + " (min bomb "  + (QB.func__Trim( (QB.func_Str( (await func_BomberRootMin(  bRootDeg))))))  + ")";
      await sub_QueueTone(  600,    35);
      } } else if (___v5526394 == "BMB_DEC") {___v4641958: { 
      if ( bSubMode ==   0) {
         if ( bProdRangeMode ==   0) {
            if ( bEditField ==   0) {
               bMinFac = Math.round(  bMinFac -  1 );
            } else {
               bMaxFac = Math.round(  bMaxFac -  1 );
            }
         } else {
            bFixedTbl = Math.round(  bFixedTbl -  1 );
         }
      } else {
         var stepDn = 0;  /* LONG */ 
         if ( bRootMaxVal > 10000) {
            stepDn = Math.round(  2500 );
         } else if ( bRootMaxVal > 1000) {
            stepDn = Math.round(  250 );
         } else {
            stepDn = Math.round(  50 );
         }
         bRootMaxVal = Math.round(  bRootMaxVal -  stepDn );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  480,    30);
      } } else if (___v5526394 == "BMB_INC") {___v4863610: { 
      if ( bSubMode ==   0) {
         if ( bProdRangeMode ==   0) {
            if ( bEditField ==   0) {
               bMinFac = Math.round(  bMinFac +  1 );
            } else {
               bMaxFac = Math.round(  bMaxFac +  1 );
            }
         } else {
            bFixedTbl = Math.round(  bFixedTbl +  1 );
         }
      } else {
         var stepUp = 0;  /* LONG */ 
         if ( bRootMaxVal >=  10000) {
            stepUp = Math.round(  2500 );
         } else if ( bRootMaxVal >=  1000) {
            stepUp = Math.round(  250 );
         } else {
            stepUp = Math.round(  50 );
         }
         bRootMaxVal = Math.round(  bRootMaxVal +  stepUp );
      }
      await sub_EnforceBomberBounds();
      await sub_SpawnBomberSortie();
      await sub_QueueTone(  640,    30);
      } } else if (___v5526394 == "BMB_DIG") {___v4090621: { 
      if ((QB.func_Len(  bInputStr))  < 5) {
         bInputStr =  bInputStr +  prm;
         await sub_QueueTone(  784,    22);
      }
      } } else if (___v5526394 == "BMB_BKSP") {___v6108686: { 
      if ((QB.func_Len(  bInputStr))  > 0) {
         bInputStr = (QB.func_Left(  bInputStr,   (QB.func_Len(  bInputStr))  -  1));
         await sub_QueueTone(  420,    25);
      }
      } } else if (___v5526394 == "BMB_FIRE") {___v2832201: { 
      await sub_CheckBomberAnswer();
      } } else if (___v5526394 == "HELP_OPEN") {___v8703525: { 
      helpOpen = Math.round(  1 );
      helpPage = Math.round(  0 );
      await sub_BuildModeHelpLines(  appMode);
      await sub_QueueTone(  600,    35);
      } } else if (___v5526394 == "HELP_PREV") {___v9838943: { 
      if ( helpPage > 0) {
         helpPage = Math.round(  helpPage -  1 );
      }
      await sub_QueueTone(  520,    30);
      } } else if (___v5526394 == "HELP_NEXT") {___v9559520: { 
      pageSize = Math.round(  14 );
      maxPage = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) );
      if ( helpPage < maxPage) {
         helpPage = Math.round(  helpPage +  1 );
      }
      await sub_QueueTone(  580,    30);
      } } else if (___v5526394 == "HELP_CLOSE") {___v2892295: { 
      helpOpen = Math.round(  0 );
      await sub_QueueTone(  420,    30);
    }  } } 
}
async function sub_VerifyCageSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var clue = '';  /* STRING */ var opCh = '';  /* STRING */ var targetVal = 0;  /* LONG */ 
   var cellCnt = 0;  /* INTEGER */ var sumV = 0;  /* LONG */ var prodV = 0;  /* LONG */ var minV = 0;  /* INTEGER */ var maxV = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v5306541 = 0; ___l9785452: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v5306541++;   if (___v5306541 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v6441501 = 0; ___l9516588: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6441501++;   if (___v6441501 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l9516588;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l9516588;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l9785452;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v6316780 = 0; ___l1376603: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6316780++;   if (___v6316780 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v7140098 = 0; ___l1634797: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7140098++;   if (___v7140098 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l1634797;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l1376603;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v7062165 = 0; ___l621142: for ( id=  1; (1 > 0) ? ( id <=  cageCount) : ( id >=  cageCount);  id+=1) { if (QB.halted()) { return; } ___v7062165++;   if (___v7062165 % 100 == 0) { await QB.autoLimit(); }
         cellCnt = Math.round(  0 );
         sumV = Math.round(  0 );
         prodV = Math.round(  1 );
         minV = Math.round(  99 );
         maxV = Math.round(  0 );
         var ___v3970631 = 0; ___l6461631: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3970631++;   if (___v3970631 % 100 == 0) { await QB.autoLimit(); }
            var ___v9635591 = 0; ___l8696439: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v9635591++;   if (___v9635591 % 100 == 0) { await QB.autoLimit(); }
               if (QB.arrayValue(cageId, [ r ,   c]).value  ==   id) {
                  v = Math.round( QB.arrayValue(cageGrid, [ r ,   c]).value );
                  cellCnt = Math.round(  cellCnt +  1 );
                  sumV = Math.round(  sumV +  v );
                  prodV = Math.round(  prodV *  v );
                  if ( v < minV) {
                     minV = Math.round(  v );
                  }
                  if ( v > maxV) {
                     maxV = Math.round(  v );
                  }
               }
            } 
         } 
         if ( cellCnt > 0) {
            clue = (QB.func__Trim( QB.arrayValue(cageClue, [ id]).value));
            opCh = (QB.func_Left(  clue,    1));
            if ( opCh ==  "+"  |  opCh ==  "*"  |  opCh ==  "-" ) {
               targetVal = Math.round( (QB.func_Val( (QB.func_Mid(  clue,    2,    10)))) );
               if ( opCh ==  "+"  &  sumV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got +"  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               } else if ( opCh ==  "*"  &  prodV !=   targetVal) {
                  failReason = "Cage "  +  clue + " got *"  + (QB.func__Trim( (QB.func_Str(  prodV))))  + ".";
               } else if ( opCh ==  "-"  & ( cellCnt !=   2 | ( maxV -  minV)  !=   targetVal) ) {
                  failReason = "Cage "  +  clue + " got -"  + (QB.func__Trim( (QB.func_Str(  maxV -  minV))))  + ".";
               }
            } else {
               targetVal = Math.round( (QB.func_Val(  clue)) );
               if ( cellCnt !=   1 |  sumV !=   targetVal) {
                  failReason = "Cell "  +  clue + " got "  + (QB.func__Trim( (QB.func_Str(  sumV))))  + ".";
               }
            }
         }
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l621142;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      if ( roundSolved ==   0) {
         roundSolved = Math.round(  1 );
         ptsEarned = Math.round(  150 - ( hintStage *  35) );
         if ( ptsEarned < 25) {
            ptsEarned = Math.round(  25 );
         }
         solvedCount = Math.round(  solvedCount +  1 );
         scoreTotal = Math.round(  scoreTotal +  ptsEarned );
         statusIsError = Math.round(  0 );
         statusMsg = "CAGE SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
         await sub_QueueWinChime();
      } else {
         statusIsError = Math.round(  0 );
         statusMsg = "Already solved! Tap NEW for next.";
      }
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitCagePuzzle();
      }
   }
}
async function sub_VerifyCrossSumSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ 
   var rowSum = 0;  /* LONG */ var colSum = 0;  /* LONG */ 
   var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   ok = Math.round(  1 );
   var ___v7019158 = 0; ___l843405: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v7019158++;   if (___v7019158 % 100 == 0) { await QB.autoLimit(); }
      rowSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v6061594 = 0; ___l3469315: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6061594++;   if (___v6061594 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            rowSum = Math.round(  rowSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( rowSum !=  QB.arrayValue(crossRowClue, [ r]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ___v5756505 = 0; ___l1831509: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5756505++;   if (___v5756505 % 100 == 0) { await QB.autoLimit(); }
      colSum = Math.round(  0 );
      mask = Math.round(  0 );
      var ___v2827601 = 0; ___l4652293: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2827601++;   if (___v2827601 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   0) {
            v = Math.round( QB.arrayValue(crossGrid, [ r ,   c]).value );
            if ( v < 1 |  v > 9) {
               ok = Math.round(  0 );
            }
            colSum = Math.round(  colSum +  v );
            if ( v >=  1 &  v <=  9) {
               bit = Math.round(  2 **  ( v -  1) );
               if (( mask &  bit)  !=   0) {
                  ok = Math.round(  0 );
               }
               mask = Math.round(  mask |  bit );
            }
         }
      } 
      if ( colSum !=  QB.arrayValue(crossColClue, [ c]).value ) {
         ok = Math.round(  0 );
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( ok ==   1) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "CROSSSUM SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Sums mismatch -> RETRY.";
      } else {
         statusMsg = "Sums mismatch -> NEW.";
         await sub_InitCrossSumPuzzle();
      }
   }
}
async function sub_VerifyOtherSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var ok = 0;  /* INTEGER */ var gVal = 0;  /* INTEGER */ var ptsEarned = 0;  /* LONG */ 
   ok = Math.round(  1 );
   var ___v9819513 = 0; ___l3088664: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v9819513++;   if (___v9819513 % 100 == 0) { await QB.autoLimit(); }
      var ___v7915179 = 0; ___l1459851: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v7915179++;   if (___v7915179 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(otherGrid, [ r ,   c]).value  ==   1) {
            gVal = Math.round(  1 );
         } else {
            gVal = Math.round(  0 );
         }
         if ( gVal !=  QB.arrayValue(otherSol, [ r ,   c]).value ) {
            ok = Math.round(  0 );
         }
      } 
   } 
   if ( ok ==   1) {
      ptsEarned = Math.round(  120 + ( nonoSize -  5)  *  16 - ( hintStage *  25) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))))  + " SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg = "Grid mismatch -> RETRY.";
      } else {
         statusMsg = "Grid mismatch -> NEW.";
         await sub_InitOtherPuzzle();
      }
   }
}
async function sub_ClearExpression() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprLen = Math.round(  0 );
   exprStr = "";
   var ___v2292288 = 0; ___l3795167: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v2292288++;   if (___v2292288 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(poolUsed, [ i]).value = Math.round(  0 );
   } 
}
async function sub_RebuildExprString() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   exprStr = "";
   var ___v331287 = 0; ___l2764671: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v331287++;   if (___v331287 % 100 == 0) { await QB.autoLimit(); }
      if ( i > 1) {
         exprStr =  exprStr + " ";
      }
      exprStr =  exprStr + QB.arrayValue(exprTokens, [ i]).value;
   } 
}
async function sub_CheckSynthesisAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var usedCount = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var errFlag = 0;  /* INTEGER */ 
   var openParens = 0;  /* INTEGER */ 
   if ( exprLen ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Build an expression first!";
      return;
   }
   usedCount = Math.round(  0 );
   var ___v5487452 = 0; ___l55145: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5487452++;   if (___v5487452 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(poolUsed, [ i]).value  ==   1) {
         usedCount = Math.round(  usedCount +  1 );
      }
   } 
   if ( appMode ==   1 &  usedCount < 4) {
      statusIsError = Math.round(  1 );
      statusMsg = "24 Game: use ALL 4 numbers.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if ( appMode ==   3 &  usedCount < 5) {
      statusIsError = Math.round(  1 );
      statusMsg = "Krypto: use ALL 5 cards.";
      await sub_QueueTone(  220,    120);
      return;
   }
   if (QB.arrayValue(exprTokKind, [ exprLen]).value  ==   1 | QB.arrayValue(exprTokens, [ exprLen]).value  ==  ")" ) {
      openParens = Math.round(  0 );
      var ___v2139522 = 0; ___l9753885: for ( i=  1; (1 > 0) ? ( i <=  exprLen) : ( i >=  exprLen);  i+=1) { if (QB.halted()) { return; } ___v2139522++;   if (___v2139522 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  "(" ) {
            openParens = Math.round(  openParens +  1 );
         }
         if (QB.arrayValue(exprTokens, [ i]).value  ==  ")" ) {
            openParens = Math.round(  openParens -  1 );
         }
      } 
      var ___v9227393 = 0; ___l8802801: while ( openParens > 0 &  exprLen < 20) { if (QB.halted()) { return; }___v9227393++;   if (___v9227393 % 100 == 0) { await QB.autoLimit(); }
         exprLen = Math.round(  exprLen +  1 );
         QB.arrayValue(exprTokens, [ exprLen]).value = ")";
         QB.arrayValue(exprTokKind, [ exprLen]).value = Math.round(  2 );
         QB.arrayValue(exprTokPool, [ exprLen]).value = Math.round(  0 );
         openParens = Math.round(  openParens -  1 );
      }
      await sub_RebuildExprString();
   }
   valRes = (await func_EvalExpression(  exprStr,    errFlag));
   if ( errFlag !=   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Invalid syntax or /0.";
      await sub_QueueTone(  200,    140);
      return;
   }
   var ptsEarned = 0;  /* LONG */ 
   if ((QB.func_Abs(  valRes -  targetNum))  < 0.0001) {
      if ( hintStage ==   0) {
         ptsEarned = Math.round(  100 );
      } else if ( hintStage ==   1) {
         ptsEarned = Math.round(  50 );
      } else {
         ptsEarned = Math.round(  25 );
      }
      roundSolved = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT! = "  + (QB.func__Trim( (QB.func_Str(  targetNum))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  240,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearExpression();
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> RETRY.";
      } else {
         statusMsg = "Got "  + (await func_FormatNum(  valRes))  + " -> NEW.";
         await sub_SetupMode(  appMode,    0);
      }
   }
}
async function func_FormatNum(v/*DOUBLE*/) {
if (QB.halted()) { return; }; 
var FormatNum = null;
/* implicit variables: */ 
   if ((QB.func_Abs(  v - (QB.func_Int(  v +  0.5))))  < 0.0001) {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v +  0.5))))));
   } else {
      FormatNum = (QB.func__Trim( (QB.func_Str( (QB.func_Int(  v *  100 +  0.5))  /  100))));
   }
return FormatNum;
}
async function sub_SubmitMathlerGuess() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var g = '';  /* STRING */ var errFlag = 0;  /* INTEGER */ var valRes = 0;  /* DOUBLE */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ 
   var secUsed = QB.initArray([{l: 1,u: 6}], 0);  /* INTEGER */ var chG = '';  /* STRING */ var chS = '';  /* STRING */ var exacts = 0;  /* INTEGER */ 
   g = QB.arrayValue(mathlerGuesses, [ mathlerCurRow]).value;
   if ((QB.func_Len(  g))  !=   6) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter 6 characters first.";
      return;
   }
   valRes = (await func_EvalExpression(  g,    errFlag));
   if ( errFlag !=   0 | (QB.func_Abs(  valRes -  mathlerTarget))  > 0.0001) {
      statusIsError = Math.round(  1 );
      statusMsg = "Guess must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))))  + "!";
      await sub_QueueTone(  220,    120);
      return;
   }
   exacts = Math.round(  0 );
   var ___v2991375 = 0; ___l1085331: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v2991375++;   if (___v2991375 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  1 );
      QB.arrayValue(secUsed, [ i]).value = Math.round(  0 );
   } 
   var ___v1625515 = 0; ___l4208668: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v1625515++;   if (___v1625515 % 100 == 0) { await QB.autoLimit(); }
      chG = (QB.func_Mid(  g,    i,    1));
      chS = (QB.func_Mid(  mathlerSecret,    i,    1));
      if ( chG ==   chS) {
         QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  3 );
         QB.arrayValue(secUsed, [ i]).value = Math.round(  1 );
         exacts = Math.round(  exacts +  1 );
      }
   } 
   var ___v7157475 = 0; ___l543799: for ( i=  1; (1 > 0) ? ( i <=  6) : ( i >=  6);  i+=1) { if (QB.halted()) { return; } ___v7157475++;   if (___v7157475 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value  ==   1) {
         chG = (QB.func_Mid(  g,    i,    1));
         var ___v2367485 = 0; ___l6585857: for ( j=  1; (1 > 0) ? ( j <=  6) : ( j >=  6);  j+=1) { if (QB.halted()) { return; } ___v2367485++;   if (___v2367485 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(secUsed, [ j]).value  ==   0 & (QB.func_Mid(  mathlerSecret,    j,    1))  ==   chG) {
               QB.arrayValue(mathlerMarks, [ mathlerCurRow ,   i]).value = Math.round(  2 );
               QB.arrayValue(secUsed, [ j]).value = Math.round(  1 );
               break ___l6585857;
            }
         } 
      }
   } 
   var ptsEarned = 0;  /* LONG */ 
   if ( exacts ==   6) {
      ptsEarned = Math.round( ( 7 -  mathlerCurRow)  *  25 );
      if ( hintStage ==   1 |  hintStage ==   2) {
         ptsEarned = Math.round(   QB.func_Fix(QB.func_Cint(ptsEarned ) / QB.func_Cint(   2)) );
      } else if ( hintStage >=  3) {
         ptsEarned = Math.round(  10 );
      }
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "SOLVED in "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else if ( mathlerCurRow >=  6) {
      mathlerOver = Math.round(  1 );
      mathlerWon = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  180,    200);
      if ( retryOnFail ==   1) {
         statusMsg = "Missed! Tap NEW MATHLER.";
      } else {
         statusMsg = "Missed "  +  mathlerSecret + " -> NEW.";
         await sub_SetupMode(  4,    0);
      }
   } else {
      mathlerCurRow = Math.round(  mathlerCurRow +  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Try "  + (QB.func__Trim( (QB.func_Str(  mathlerCurRow))))  + "/6: Must equal "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget))));
      await sub_QueueTone(  580,    50);
   }
}
async function sub_BuildModeHelpLines(m/*INTEGER*/) {
if (QB.halted()) { return; }; m = Math.round(m); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v3058843 = 0; ___l7197282: for ( i=  1; (1 > 0) ? ( i <=  60) : ( i >=  60);  i+=1) { if (QB.halted()) { return; } ___v3058843++;   if (___v3058843 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(helpLines, [ i]).value = "";
   } 
   helpLineCount = Math.round(  0 );
   ___v8492489: { var ___v3796304 =  m; 
      if (___v3796304 ==  1) {___v8053226: { 
      await sub_AddHelp( "24 GAME (Mode 1) - Overview");
      await sub_AddHelp( "Make exact 24 using ALL 4 tiles once.");
      await sub_AddHelp( "Board: TARGET box, formula bar, 4");
      await sub_AddHelp( "number tiles, ops row, CHECK button.");
      await sub_AddHelp( "Operands: +, -, *, /, ( ). * and /");
      await sub_AddHelp( "run before + and - unless grouped.");
      await sub_AddHelp( "Example: 3,3,8,8 -> 8/(3-8/3) = 24.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Tap tiles to spend (used dim).");
      await sub_AddHelp( "2. Tap operators/parens to build.");
      await sub_AddHelp( "3. BKSP refunds last; CLEAR resets.");
      await sub_AddHelp( "4. HINT shows a verified solution.");
      await sub_AddHelp( "5. Watch /0 or leftover tiles.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. RETRY replays same pool on miss.");
      await sub_AddHelp( "8. NEW deals a fresh 24 puzzle.");
      } } else if (___v3796304 ==  2) {___v5298139: { 
      await sub_AddHelp( "COUNTDOWN (Mode 2) - Overview");
      await sub_AddHelp( "Hit 3-digit target (101-999) using");
      await sub_AddHelp( "ANY subset of 6 tiles once each.");
      await sub_AddHelp( "Board: 2 large (25-100) + 4 small");
      await sub_AddHelp( "(1-10) tiles, formula bar, CHECK.");
      await sub_AddHelp( "Operands: +, -, *, / with ( ).");
      await sub_AddHelp( "Example: (100+75)*4-(6/2) = 697.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. You do NOT need all 6 tiles.");
      await sub_AddHelp( "2. Aim near target with large tiles.");
      await sub_AddHelp( "3. Fine-tune with small tiles.");
      await sub_AddHelp( "4. Avoid division remainders/errors.");
      await sub_AddHelp( "5. HINT shows a build path.");
      await sub_AddHelp( "6. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "7. FAIL:RETRY keeps same board.");
      await sub_AddHelp( "8. NEW generates a fresh target.");
      } } else if (___v3796304 ==  3) {___v5157028: { 
      await sub_AddHelp( "KRYPTO (Mode 3) - Overview");
      await sub_AddHelp( "Use ALL 5 cards (1-14) once with");
      await sub_AddHelp( "+, -, *, /, ( ) to match TARGET.");
      await sub_AddHelp( "Board: 2-row card pool, expr box,");
      await sub_AddHelp( "operator keys, BKSP/CLEAR/HINT.");
      await sub_AddHelp( "Operands: std precedence applies;");
      await sub_AddHelp( "parentheses override left-to-right.");
      await sub_AddHelp( "Example: (14/7)*5+11-2 = 19.");
      await sub_AddHelp( "How to play (Pg 2)");
      await sub_AddHelp( "1. Spend all 5 cards before check.");
      await sub_AddHelp( "2. BKSP steps back one token.");
      await sub_AddHelp( "3. Check status bar for /0 warnings.");
      await sub_AddHelp( "4. HINT gives a target-area cue.");
      await sub_AddHelp( "5. CHECK ANSWER awards +100 pts.");
      await sub_AddHelp( "6. RETRY/NEW follows top toggle.");
      } } else if (___v3796304 ==  4) {___v2674478: { 
      await sub_AddHelp( "MATHLER (Mode 4) - Overview");
      await sub_AddHelp( "Wordle-style math: find 6-char");
      await sub_AddHelp( "equation for TARGET in 6 tries.");
      await sub_AddHelp( "Board: 6x6 grid + digit/op pad.");
      await sub_AddHelp( "Operands: *, /, +, - (no spaces).");
      await sub_AddHelp( "Every guess MUST equal TARGET.");
      await sub_AddHelp( "Example: 21-6/2 = 18 (6 chars).");
      await sub_AddHelp( "Tile colors (Pg 2)");
      await sub_AddHelp( "GREEN: exact char & exact slot.");
      await sub_AddHelp( "YELLOW: in secret, wrong slot");
      await sub_AddHelp( "(duplicates counted safely).");
      await sub_AddHelp( "GRAY: not in remaining slots.");
      await sub_AddHelp( "1. Type 6 chars, tap SUBMIT GUESS.");
      await sub_AddHelp( "2. HNT reveals first 2 chars.");
      await sub_AddHelp( "3. Faster solves earn more points.");
      await sub_AddHelp( "4. NEW MATHLER starts next round.");
      } } else if (___v3796304 ==  5) {___v3214781: { 
      await sub_AddHelp( "CAGE (Mode 5) - 4x4 KenKen");
      await sub_AddHelp( "Fill 4x4 grid with 1, 2, 3, 4");
      await sub_AddHelp( "so that every row and every column");
      await sub_AddHelp( "contains each digit once, while each");
      await sub_AddHelp( "grouped cage hits its math clue.");
      await sub_AddHelp( "Clues: + sum, * product, - diff.");
      await sub_AddHelp( "1. Tap a square to select it.");
      await sub_AddHelp( "2. Tap 1-4 to fill, or CLR to blank.");
      await sub_AddHelp( "3. HINT gives opening row values.");
      await sub_AddHelp( "4. CHECK CAGE awards +150 pts.");
      await sub_AddHelp( "5. Mismatch triggers RETRY or NEW.");
      } } else if (___v3796304 ==  6) {___v9190916: { 
      await sub_AddHelp( "CROSSSUM (Mode 6) - 4x4 Kakuro");
      await sub_AddHelp( "Fill open squares with 1-9 so each");
      await sub_AddHelp( "row and column adds up to its clue.");
      await sub_AddHelp( "1. Tap an unshaded cell (.).");
      await sub_AddHelp( "2. Pick 1-9 from the 2-row keypad.");
      await sub_AddHelp( "3. CLR clears the selected cell.");
      await sub_AddHelp( "4. HINT reveals Row 1 sum.");
      await sub_AddHelp( "5. CHECK SUMS awards +150 pts.");
      await sub_AddHelp( "6. Mismatch triggers RETRY or NEW.");
      } } else if (___v3796304 ==  8) {___v7846373: { 
      await sub_AddHelp( "MAGICSQ (Mode 8) - 3x3 Magic Square");
      await sub_AddHelp( "Place all 9 numbers from the pool");
      await sub_AddHelp( "so every row, column, and both");
      await sub_AddHelp( "main diagonals equal MAGIC SUM.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open cell to select it.");
      await sub_AddHelp( "2. Tap a number from the pool below.");
      await sub_AddHelp( "3. CLR blanks the selected cell.");
      await sub_AddHelp( "4. HINT locks a row or column.");
      await sub_AddHelp( "5. CHECK MAGIC awards +150 pts.");
      } } else if (___v3796304 ==  9) {___v4003416: { 
      await sub_AddHelp( "FUTOSHIKI (Mode 9) - 4x4 Inequalities");
      await sub_AddHelp( "Fill grid with 1-4 once per row and");
      await sub_AddHelp( "column while obeying < > ^ v signs.");
      await sub_AddHelp( "< or > compares left vs right cell.");
      await sub_AddHelp( "^ or v points toward smaller cell.");
      await sub_AddHelp( "Green cells are locked givens/hints.");
      await sub_AddHelp( "1. Tap a cell, then tap 1-4.");
      await sub_AddHelp( "2. CHECK FUTO awards +150 pts.");
      } } else if (___v3796304 ==  10) {___v3537049: { 
      await sub_AddHelp( "PYRAMID (Mode 10) - Sum Stack");
      await sub_AddHelp( "Each brick equals the sum of the");
      await sub_AddHelp( "two bricks directly underneath it.");
      await sub_AddHelp( "Green bricks are locked givens/hints.");
      await sub_AddHelp( "1. Tap an open brick to select it.");
      await sub_AddHelp( "2. Tap 1-20 or +1/-1 to adjust.");
      await sub_AddHelp( "3. CHECK PYR awards +150 pts.");
      } } else if (___v3796304 ==  11) {___v7796866: { 
      await sub_AddHelp( "PRIMES (Mode 11) - Factorization");
      await sub_AddHelp( "Break TARGET into prime factors.");
      await sub_AddHelp( "1. Tap prime tiles (2,3,5,7,11,13)");
      await sub_AddHelp( "   to multiply toward TARGET.");
      await sub_AddHelp( "2. BKSP removes last factor.");
      await sub_AddHelp( "3. HINT reveals next prime factor.");
      await sub_AddHelp( "4. CHECK PRIMES awards +100 pts.");
      } } else if (___v3796304 ==  12) {___v5810262: { 
      await sub_AddHelp( "250PRIMES (Mode 12) - Prime Trainer");
      await sub_AddHelp( "Memorize the first 250 prime numbers");
      await sub_AddHelp( "(from #1 = 2 up to #250 = 1583).");
      await sub_AddHelp( "1. Type Prime #N using 0-9 keypad.");
      await sub_AddHelp( "2. Tap CHECK to verify & advance.");
      await sub_AddHelp( "3. Tap REVEAL anytime to see Prime #N");
      await sub_AddHelp( "   and step forward to the next prime.");
      await sub_AddHelp( "4. Tap LIST 250 to browse all 250.");
      await sub_AddHelp( "5. Tap RESET to restart at Prime #1.");
      } } else if (___v3796304 ==  13) {___v1266535: { 
      await sub_AddHelp( "BOMBER (Mode 13) - Product & Root");
      await sub_AddHelp( "Intercept falling bombs before ground");
      await sub_AddHelp( "impact by typing the exact answer.");
      await sub_AddHelp( "SUB:PROD: enter A x B product.");
      await sub_AddHelp( "  RNG toggles Min..Max vs Fixed Table.");
      await sub_AddHelp( "SUB:ROOT: enter X-th root of bomb.");
      await sub_AddHelp( "  Root:X cycles 2nd..9th root.");
      await sub_AddHelp( "Re-Play Fails?(#) drills missed items.");
      await sub_AddHelp( "Every 5 hits speeds up bomb descent.");
      } } else { ___v783336: { 
      await sub_AddHelp( "NONOGRAM (Mode 7) - 10x10 Nonogram");
      await sub_AddHelp( "Edge clues show runs of filled (#)");
      await sub_AddHelp( "squares separated by hyphens (e.g.");
      await sub_AddHelp( "2-1 = group of 2, gap, group of 1).");
      await sub_AddHelp( "Tap cycles empty > # > X > empty.");
      await sub_AddHelp( "1. Start with largest runs.");
      await sub_AddHelp( "2. Cross-check rows & columns.");
      await sub_AddHelp( "3. CHECK GRID awards +120 pts.");
      await sub_AddHelp( "4. Mismatch triggers RETRY or NEW.");
    }  } } 
}
async function sub_AddHelp(txt/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( helpLineCount < 60) {
      helpLineCount = Math.round(  helpLineCount +  1 );
      QB.arrayValue(helpLines, [ helpLineCount]).value = (QB.func_Left(  txt,    40));
   }
}
async function sub_DrawHelpOverlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var pageSize = 0;  /* INTEGER */ var lineStep = 0;  /* INTEGER */ 
   var startIdx = 0;  /* INTEGER */ var endIdx = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ 
   var totalPages = 0;  /* INTEGER */ 
   pageSize = Math.round(  22 );
   lineStep = Math.round(  20 );
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  helpPage *  pageSize +  1 );
   endIdx = Math.round(  startIdx +  pageSize -  1 );
   if ( endIdx > helpLineCount) {
      endIdx = Math.round(  helpLineCount );
   }
   yPos = Math.round(  60 );
   var ___v1168445 = 0; ___l1451072: for ( i=  startIdx; (1 > 0) ? ( i <=  endIdx) : ( i >=  endIdx);  i+=1) { if (QB.halted()) { return; } ___v1168445++;   if (___v1168445 % 100 == 0) { await QB.autoLimit(); }
      if ( i ==   startIdx | (QB.func_Right( QB.arrayValue(helpLines, [ i]).value ,    5))  ==  "(Pg 2)" ) {
         QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
      } else {
         QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
      }
      QB.sub__PrintString( 16 ,   yPos,   QB.arrayValue(helpLines, [ i]).value);
      yPos = Math.round(  yPos +  lineStep );
   } 
   totalPages = Math.round(  QB.func_Fix(QB.func_Cint(( helpLineCount -  1)  ) / QB.func_Cint(   pageSize)) +  1 );
   if ( totalPages < 1) {
      totalPages = Math.round(  1 );
   }
   if ( helpPage >=  totalPages) {
      helpPage = Math.round(  totalPages -  1 );
   }
   if ( helpPage < 0) {
      helpPage = Math.round(  0 );
   }
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 265 ,   550,   "Pg "  + (QB.func__Trim( (QB.func_Str(  helpPage +  1))))  + "/"  + (QB.func__Trim( (QB.func_Str(  totalPages)))));
   if ( helpPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "BACK" ,   "HELP_PREV" ,   "");
   }
   if ( endIdx < helpLineCount) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT PG" ,   "HELP_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "HELP_CLOSE" ,   "");
}
async function func_EvalExpression(src/*STRING*/,errOut/*INTEGER*/) {
if (QB.halted()) { return; }; errOut = Math.round(errOut); 
var EvalExpression = null;
/* implicit variables: */ 
   var clean = '';  /* STRING */ var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var res = 0;  /* DOUBLE */ 
   clean = "";
   var ___v281401 = 0; ___l8729582: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  src))) : ( i >= (QB.func_Len(  src)));  i+=1) { if (QB.halted()) { return; } ___v281401++;   if (___v281401 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  src,    i,    1));
      if ( c !=  " " ) {
         clean =  clean +  c;
      }
   } 
   evalSrc =  clean;
   evalPos = Math.round(  1 );
   evalErr = Math.round(  0 );
   if ((QB.func_Len(  evalSrc))  ==   0) {
      errOut = Math.round(  1 );
      EvalExpression =  0;
      return EvalExpression;
   }
   res = await func_ParseExpr();
   if ( evalPos <= (QB.func_Len(  evalSrc)) ) {
      evalErr = Math.round(  1 );
   }
   errOut = Math.round(  evalErr );
   EvalExpression =  res;
return EvalExpression;
}
async function func_ParseExpr() {
if (QB.halted()) { return; }; 
var ParseExpr = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseTerm();
   var ___v8120753 = 0; ___l9795257: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v8120753++;   if (___v8120753 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "+"  |  op ==  "-" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseTerm();
         if ( op ==  "+" ) {
            leftVal =  leftVal +  rightVal;
         } else {
            leftVal =  leftVal -  rightVal;
         }
      } else {
         break ___l9795257;
      }
   }
   ParseExpr =  leftVal;
return ParseExpr;
}
async function func_ParseTerm() {
if (QB.halted()) { return; }; 
var ParseTerm = null;
/* implicit variables: */ 
   var leftVal = 0;  /* DOUBLE */ var rightVal = 0;  /* DOUBLE */ var op = '';  /* STRING */ 
   leftVal = await func_ParseFactor();
   var ___v6079705 = 0; ___l4418071: while ( evalPos <= (QB.func_Len(  evalSrc))  &  evalErr ==   0) { if (QB.halted()) { return; }___v6079705++;   if (___v6079705 % 100 == 0) { await QB.autoLimit(); }
      op = (QB.func_Mid(  evalSrc,    evalPos,    1));
      if ( op ==  "*"  |  op ==  "/" ) {
         evalPos = Math.round(  evalPos +  1 );
         rightVal = await func_ParseFactor();
         if ( op ==  "*" ) {
            leftVal =  leftVal *  rightVal;
         } else {
            if ((QB.func_Abs(  rightVal))  < 0.0000001) {
               evalErr = Math.round(  1 );
               ParseTerm =  0;
               return ParseTerm;
            }
            leftVal =  leftVal /  rightVal;
         }
      } else {
         break ___l4418071;
      }
   }
   ParseTerm =  leftVal;
return ParseTerm;
}
async function func_ParseFactor() {
if (QB.halted()) { return; }; 
var ParseFactor = null;
/* implicit variables: */ 
   var ch = '';  /* STRING */ var numStr = '';  /* STRING */ var v = 0;  /* DOUBLE */ 
   if ( evalPos >(QB.func_Len(  evalSrc))  |  evalErr !=   0) {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
      return ParseFactor;
   }
   ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
   if ( ch ==  "(" ) {
      evalPos = Math.round(  evalPos +  1 );
      v = await func_ParseExpr();
      if ( evalPos >(QB.func_Len(  evalSrc))  | (QB.func_Mid(  evalSrc,    evalPos,    1))  !=  ")" ) {
         evalErr = Math.round(  1 );
         ParseFactor =  0;
         return ParseFactor;
      }
      evalPos = Math.round(  evalPos +  1 );
      ParseFactor =  v;
   } else if ( ch >= "0"  &  ch <= "9" ) {
      numStr = "";
      var ___v9353341 = 0; ___l6309037: while ( evalPos <= (QB.func_Len(  evalSrc))) { if (QB.halted()) { return; }___v9353341++;   if (___v9353341 % 100 == 0) { await QB.autoLimit(); }
         ch = (QB.func_Mid(  evalSrc,    evalPos,    1));
         if ( ch >= "0"  &  ch <= "9" ) {
            numStr =  numStr +  ch;
            evalPos = Math.round(  evalPos +  1 );
         } else {
            break ___l6309037;
         }
      }
      ParseFactor = (QB.func_Val(  numStr));
   } else {
      evalErr = Math.round(  1 );
      ParseFactor =  0;
   }
return ParseFactor;
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var btnBg = 0;  /* _UNSIGNED LONG */ var tx = 0;  /* INTEGER */ 
   var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   var sndLbl = '';  /* STRING */ var failLbl = '';  /* STRING */ var pgLbl = '';  /* STRING */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub_Line(false,  0 ,   0, false,  SCR_W ,   44,   (QB.func__RGB32(  16,    48,    102)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  16,    48,    102)));
   QB.sub__PrintString( 6 ,   14,   "P:"  + (QB.func__Trim( (QB.func_Str(  scoreTotal)))));
   await sub_RegisterBtn(  58,    8,    26,    28,   "?" ,   "HELP_OPEN" ,   "");
   if ( modePage ==   0) {
      pgLbl = "Pg2";
   } else if ( modePage ==   1) {
      pgLbl = "Pg3";
   } else if ( modePage ==   2) {
      pgLbl = "Pg4";
   } else {
      pgLbl = "Pg1";
   }
   await sub_RegisterBtn(  88,    8,    40,    28,    pgLbl,   "PAGE" ,   "");
   if ( retryOnFail ==   1) {
      failLbl = "FAIL:RETRY";
   } else {
      failLbl = "FAIL:NEW";
   }
   await sub_RegisterBtn(  132,    8,    78,    28,    failLbl,   "RETRY_TOGGLE" ,   "");
   if ( soundMuted ==   1) {
      sndLbl = "SND:OFF";
   } else {
      sndLbl = "SND:ON";
   }
   await sub_RegisterBtn(  214,    8,    62,    28,    sndLbl,   "SOUND" ,   "");
   await sub_RegisterBtn(  280,    8,    74,    28,   "NEW" ,   "NEW" ,   "");
   if ( modePage ==   0) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "24 GAME" ,   "MODE" ,   "1");
      await sub_RegisterBtn(  95,    50,    82,    32,   "COUNTDN" ,   "MODE" ,   "2");
      await sub_RegisterBtn(  182,    50,    82,    32,   "KRYPTO" ,   "MODE" ,   "3");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MATHLER" ,   "MODE" ,   "4");
   } else if ( modePage ==   1) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "CAGE" ,   "MODE" ,   "5");
      await sub_RegisterBtn(  95,    50,    82,    32,   "CROSSSUM" ,   "MODE" ,   "6");
      await sub_RegisterBtn(  182,    50,    82,    32,   "NONOGRAM" ,   "MODE" ,   "7");
      await sub_RegisterBtn(  269,    50,    83,    32,   "MAGICSQ" ,   "MODE" ,   "8");
   } else if ( modePage ==   2) {
      await sub_RegisterBtn(  8,    50,    82,    32,   "FUTOSHIKI" ,   "MODE" ,   "9");
      await sub_RegisterBtn(  95,    50,    82,    32,   "PYRAMID" ,   "MODE" ,   "10");
      await sub_RegisterBtn(  182,    50,    82,    32,   "PRIMES" ,   "MODE" ,   "11");
      await sub_RegisterBtn(  269,    50,    83,    32,   "250PRIMES" ,   "MODE" ,   "12");
   } else {
      var pauseLbl = '';  /* STRING */ 
      if ( bPaused ==   1) {
         pauseLbl = "PAUSED";
      } else {
         pauseLbl = "PAUSE";
      }
      await sub_RegisterBtn(  8,    50,    96,    32,    pauseLbl,   "BMB_PAUSE" ,   "");
      await sub_RegisterBtn(  110,    50,    52,    32,   "SPD-" ,   "BMB_SPD_DN" ,   "");
      await sub_RegisterBtn(  166,    50,    128,    32,   "SPEED: "  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  bBombSpeed *  100 +  0.5))))))  + "%" ,   "BMB_SPD_RST" ,   "");
      await sub_RegisterBtn(  298,    50,    54,    32,   "SPD+" ,   "BMB_SPD_UP" ,   "");
   }
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  138,    36,    36)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  30,    36,    48)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    218,    110)) );
   }
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  8 ,   88, false,  SCR_W -  8 ,   114,   (QB.func__RGB32(  72,    88,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   QB.sub__PrintString( 14 ,   94,   (QB.func_Left(  statusMsg,    41)));
   ___v8603663: { var ___v898529 =  appMode; 
      if (___v898529 ==  1 || ___v898529 ==    2 || ___v898529 ==    3) {___v5341164: { 
      await sub_DrawSynthesisUI();
      } } else if (___v898529 ==  4) {___v4944946: { 
      await sub_DrawMathlerUI();
      } } else if (___v898529 ==  5) {___v8559750: { 
      await sub_DrawCageUI();
      } } else if (___v898529 ==  6) {___v4811895: { 
      await sub_DrawCrossSumUI();
      } } else if (___v898529 ==  7) {___v1640787: { 
      await sub_DrawOtherUI();
      } } else if (___v898529 ==  8) {___v3773130: { 
      await sub_DrawMagicUI();
      } } else if (___v898529 ==  9) {___v1394044: { 
      await sub_DrawFutoUI();
      } } else if (___v898529 ==  10) {___v852470: { 
      await sub_DrawPyramidUI();
      } } else if (___v898529 ==  11) {___v2388689: { 
      await sub_DrawPrimeUI();
      } } else if (___v898529 ==  12) {___v7420536: { 
      await sub_DrawPrime250UI();
      } } else if (___v898529 ==  13) {___v5278485: { 
      await sub_DrawBomberUI();
    }  } } 
   var ___v1728548 = 0; ___l7219164: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v1728548++;   if (___v1728548 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetBtnColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
   } 
   if ( helpOpen ==   1) {
      var helpBtnStart = 0;  /* INTEGER */ 
      helpBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawHelpOverlay();
      var ___v8756166 = 0; ___l6581134: for ( i=  helpBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v8756166++;   if (___v8756166 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "HELP_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
   if ( p250ListOpen ==   1) {
      var pListBtnStart = 0;  /* INTEGER */ 
      pListBtnStart = Math.round(  btnCount +  1 );
      await sub_DrawPrime250Overlay();
      var ___v7798182 = 0; ___l6407704: for ( i=  pListBtnStart; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v7798182++;   if (___v7798182 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(btns, [ i]).value .action ==  "P250_LIST_CLOSE" ) {
            btnBg = Math.round( (QB.func__RGB32(  148,    54,    54)) );
         } else {
            btnBg = Math.round( (QB.func__RGB32(  50,    98,    152)) );
         }
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
         QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    148,    170)) , 'B', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
         tx = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
         QB.sub__PrintString( tx ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(btns, [ i]).value .label);
      } 
   }
}
async function sub_DrawCageUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var id = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var codeStr = '';  /* STRING */ 
   sz = Math.round(  66 );
   var ___v6317442 = 0; ___l9966470: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v6317442++;   if (___v6317442 % 100 == 0) { await QB.autoLimit(); }
      var ___v2260799 = 0; ___l3072021: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2260799++;   if (___v2260799 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  44 + ( c -  1)  * ( sz +  2) );
         gy = Math.round(  128 + ( r -  1)  * ( sz +  2) );
         id = Math.round( QB.arrayValue(cageId, [ r ,   c]).value );
         if (QB.arrayValue(cageGrid, [ r ,   c]).value  ==   0) {
            lbl = QB.arrayValue(cageClue, [ id]).value;
         } else {
            lbl = QB.arrayValue(cageClue, [ id]).value  + " "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(cageGrid, [ r ,   c]).value))));
         }
         codeStr = (QB.func__Trim( (QB.func_Str(  r *  10 +  c))));
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CAGE_SEL" ,    codeStr);
      } 
   } 
   await sub_RegisterBtn(  8,    424,    62,    48,   "1" ,   "CAGE_NUM" ,   "1");
   await sub_RegisterBtn(  76,    424,    62,    48,   "2" ,   "CAGE_NUM" ,   "2");
   await sub_RegisterBtn(  144,    424,    62,    48,   "3" ,   "CAGE_NUM" ,   "3");
   await sub_RegisterBtn(  212,    424,    62,    48,   "4" ,   "CAGE_NUM" ,   "4");
   await sub_RegisterBtn(  280,    424,    72,    48,   "CLR" ,   "CAGE_CLR" ,   "");
   await sub_RegisterBtn(  8,    486,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    486,    226,    48,   "CHECK CAGE" ,   "CAGE_CHK" ,   "");
}
async function sub_DrawCrossSumUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var colHdr = '';  /* STRING */ 
   colHdr = "  ";
   var ___v4181185 = 0; ___l5711921: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v4181185++;   if (___v4181185 % 100 == 0) { await QB.autoLimit(); }
      colHdr =  colHdr + "  "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossColClue, [ c]).value))))  + "   ";
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,    colHdr);
   sz = Math.round(  56 );
   var ___v2336246 = 0; ___l6680498: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2336246++;   if (___v2336246 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v8576034 = 0; ___l5282942: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8576034++;   if (___v8576034 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  16 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(crossShaded, [ r ,   c]).value  ==   1) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  40,    46,    58)) , 'BF', undefined);
            QB.sub_Line(false,  gx ,   gy, false,  gx +  sz ,   gy +  sz,   (QB.func__RGB32(  90,    102,    122)) , 'B', undefined);
         } else {
            if (QB.arrayValue(crossGrid, [ r ,   c]).value  ==   0) {
               lbl = ".";
            } else {
               lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossGrid, [ r ,   c]).value))));
            }
            await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "CROSS_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         }
      } 
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 276 ,   gy +  20,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(crossRowClue, [ r]).value)))));
   } 
   var k = 0;  /* INTEGER */ 
   var ___v5332264 = 0; ___l6672223: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v5332264++;   if (___v5332264 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    412,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    460,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  4)))) ,   "CROSS_NUM" ,   (QB.func__Trim( (QB.func_Str(  k +  4)))));
   } 
   await sub_RegisterBtn(  8,    512,    100,    46,   "CLR" ,   "CROSS_CLR" ,   "");
   await sub_RegisterBtn(  114,    512,    100,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  220,    512,    132,    46,   "CHECK SUMS" ,   "CROSS_CHK" ,   "");
}
async function sub_DrawOtherUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var ch = '';  /* STRING */ 
   var k = 0;  /* INTEGER */ var startP = 0;  /* INTEGER */ var dashP = 0;  /* INTEGER */ 
   var parts = QB.initArray([{l: 1,u: 5}], '');  /* STRING */ var partCnt = 0;  /* INTEGER */ 
   var sizeLbl = '';  /* STRING */ 
   sz = Math.round(   QB.func_Fix(QB.func_Cint(270 ) / QB.func_Cint(   nonoSize)) );
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   var ___v6521640 = 0; ___l9881314: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v6521640++;   if (___v6521640 % 100 == 0) { await QB.autoLimit(); }
      gx = Math.round(  72 + ( c -  1)  * ( sz +  1) );
      partCnt = Math.round(  0 );
      startP = Math.round(  1 );
      var ___v5675732 = 0; ___l113235: do { if (QB.halted()) { return; }___v5675732++;   if (___v5675732 % 100 == 0) { await QB.autoLimit(); }
         dashP = Math.round( (QB.func_InStr(  startP,   QB.arrayValue(otherColClue, [ c]).value ,   "-")) );
         partCnt = Math.round(  partCnt +  1 );
         if ( dashP > 0) {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP,    dashP -  startP));
            startP = Math.round(  dashP +  1 );
         } else {
            QB.arrayValue(parts, [ partCnt]).value = (QB.func_Mid( QB.arrayValue(otherColClue, [ c]).value ,    startP));
            break ___l113235;
         }
      } while (( partCnt < 5))
      var ___v9109924 = 0; ___l9351398: for ( k=  1; (1 > 0) ? ( k <=  partCnt) : ( k >=  partCnt);  k+=1) { if (QB.halted()) { return; } ___v9109924++;   if (___v9109924 % 100 == 0) { await QB.autoLimit(); }
         gy = Math.round(  192 - ( partCnt -  k +  1)  *  14 );
         QB.sub__PrintString( gx + (  QB.func_Fix(QB.func_Cint(sz ) / QB.func_Cint(   2)))  -  4 - ((QB.func_Len( QB.arrayValue(parts, [ k]).value))  -  1)  *  4 ,   gy,   QB.arrayValue(parts, [ k]).value);
      } 
   } 
   var ___v4443921 = 0; ___l1852777: for ( r=  1; (1 > 0) ? ( r <=  nonoSize) : ( r >=  nonoSize);  r+=1) { if (QB.halted()) { return; } ___v4443921++;   if (___v4443921 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  196 + ( r -  1)  * ( sz +  1) );
      QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
      QB.sub__PrintString( 68 - (QB.func_Len( QB.arrayValue(otherRowClue, [ r]).value))  *  8 ,   gy +  QB.func_Fix(QB.func_Cint(( sz -  16)  ) / QB.func_Cint(   2)),   QB.arrayValue(otherRowClue, [ r]).value);
      var ___v7286320 = 0; ___l3586382: for ( c=  1; (1 > 0) ? ( c <=  nonoSize) : ( c >=  nonoSize);  c+=1) { if (QB.halted()) { return; } ___v7286320++;   if (___v7286320 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  72 + ( c -  1)  * ( sz +  1) );
         ___v1395742: { var ___v7179546 = QB.arrayValue(otherGrid, [ r ,   c]).value; 
            if (___v7179546 ==  1) {___v6434532: { 
            ch = "#";
            } } else if (___v7179546 ==  2) {___v131028: { 
            ch = "X";
            } } else { ___v6977942: { 
            ch = "";
          }  } } 
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    ch,   "OTHER_CELL" ,   (QB.func__Trim( (QB.func_Str(  r *  100 +  c)))));
      } 
   } 
   sizeLbl = (QB.func__Trim( (QB.func_Str(  nonoSize))))  + "x"  + (QB.func__Trim( (QB.func_Str(  nonoSize))));
   await sub_RegisterBtn(  8,    520,    86,    48,    sizeLbl,   "NONO_SIZE" ,   "");
   await sub_RegisterBtn(  100,    520,    86,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  192,    520,    160,    48,   "CHECK GRID" ,   "OTHER_CHK" ,   "");
}
async function sub_DrawSynthesisUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var cols = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var submitLbl = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   178,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "TARGET:");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 150 ,   142,   (QB.func__Trim( (QB.func_Str(  targetNum)))));
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   186, false,  SCR_W -  8 ,   240,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  exprStr))  ==   0) {
      QB.sub__PrintString( 18 ,   205,   "Tap numbers & operators below...");
   } else {
      QB.sub__PrintString( 18 ,   205,   (QB.func_Left(  exprStr,    40)));
   }
   gap = Math.round(  8 );
   if ( poolCount <=  4) {
      cols = Math.round(  poolCount );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v2105445 = 0; ___l9502997: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v2105445++;   if (___v2105445 % 100 == 0) { await QB.autoLimit(); }
         bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
         await sub_RegisterBtn(  bx,    256,    bw,    58,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   } else {
      cols = Math.round(  3 );
      bw = Math.round(  QB.func_Fix(QB.func_Cint(( 344 - ( cols -  1)  *  gap)  ) / QB.func_Cint(   cols)) );
      var ___v5384316 = 0; ___l5640264: for ( i=  1; (1 > 0) ? ( i <=  poolCount) : ( i >=  poolCount);  i+=1) { if (QB.halted()) { return; } ___v5384316++;   if (___v5384316 % 100 == 0) { await QB.autoLimit(); }
         if ( i <=  3) {
            bx = Math.round(  8 + ( i -  1)  * ( bw +  gap) );
            by = Math.round(  250 );
         } else {
            bx = Math.round(  8 + ( i -  4)  * ( bw +  gap) );
            by = Math.round(  314 );
         }
         await sub_RegisterBtn(  bx,    by,    bw,    54,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(poolNums, [ i]).value)))) ,   "POOL" ,   (QB.func__Trim( (QB.func_Str(  i)))));
      } 
   }
   by = Math.round(  382 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    52,   "+" ,   "OP" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    52,   "-" ,   "OP" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    52,   "*" ,   "OP" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    52,   "/" ,   "OP" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    52,   "(" ,   "OP" ,   "(");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    52,   ")" ,   "OP" ,   ")");
   await sub_RegisterBtn(  8,    446,    110,    48,   "BKSP" ,   "BKSP" ,   "");
   await sub_RegisterBtn(  125,    446,    110,    48,   "CLEAR" ,   "CLR" ,   "");
   await sub_RegisterBtn(  242,    446,    110,    48,   "HINT" ,   "HINT" ,   "");
   if ( roundSolved ==   1) {
      submitLbl = "NEXT PUZZLE";
   } else {
      submitLbl = "CHECK ANSWER";
   }
   await sub_RegisterBtn(  8,    506,    344,    58,    submitLbl,   "CHECK" ,   "");
   QB.sub_Color( (QB.func__RGB32(  140,    160,    185)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   586,   "Solved: "  + (QB.func__Trim( (QB.func_Str(  solvedCount))))  + "  |  Gen: ON-THE-FLY");
}
async function sub_DrawMathlerUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var cellW = 0;  /* INTEGER */ var cellH = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var cellBg = 0;  /* _UNSIGNED LONG */ var ch = '';  /* STRING */ var submitLbl = '';  /* STRING */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 12 ,   122,   "Find hidden 6-char equation = "  + (QB.func__Trim( (QB.func_Str(  mathlerTarget)))));
   cellW = Math.round(  48 );
   cellH = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v4076291 = 0; ___l1981627: for ( r=  1; (1 > 0) ? ( r <=  6) : ( r >=  6);  r+=1) { if (QB.halted()) { return; } ___v4076291++;   if (___v4076291 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( cellH +  gap) );
      var ___v9943225 = 0; ___l4007509: for ( c=  1; (1 > 0) ? ( c <=  6) : ( c >=  6);  c+=1) { if (QB.halted()) { return; } ___v9943225++;   if (___v9943225 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  21 + ( c -  1)  * ( cellW +  gap) );
         ___v6498073: { var ___v1822967 = QB.arrayValue(mathlerMarks, [ r ,   c]).value; 
            if (___v1822967 ==  3) {___v3404761: { 
            cellBg = Math.round( (QB.func__RGB32(  46,    138,    72)) );
            } } else if (___v1822967 ==  2) {___v4263678: { 
            cellBg = Math.round( (QB.func__RGB32(  184,    146,    36)) );
            } } else if (___v1822967 ==  1) {___v3824989: { 
            cellBg = Math.round( (QB.func__RGB32(  62,    68,    80)) );
            } } else { ___v8101870: { 
            cellBg = Math.round( (QB.func__RGB32(  28,    34,    46)) );
          }  } } 
         QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,    cellBg, 'BF', undefined);
         if ( r ==   mathlerCurRow &  mathlerOver ==   0) {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  130,    175,    225)) , 'B', undefined);
         } else {
            QB.sub_Line(false,  gx ,   gy, false,  gx +  cellW ,   gy +  cellH,   (QB.func__RGB32(  82,    95,    118)) , 'B', undefined);
         }
         if ( c <= (QB.func_Len( QB.arrayValue(mathlerGuesses, [ r]).value)) ) {
            ch = (QB.func_Mid( QB.arrayValue(mathlerGuesses, [ r]).value ,    c,    1));
            QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    cellBg);
            QB.sub__PrintString( gx +  20 ,   gy +  13,    ch);
         }
      } 
   } 
   var bw = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  440 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "1" ,   "MKEY" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "2" ,   "MKEY" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "3" ,   "MKEY" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "4" ,   "MKEY" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "5" ,   "MKEY" ,   "5");
   by = Math.round(  488 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "6" ,   "MKEY" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "7" ,   "MKEY" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "8" ,   "MKEY" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "9" ,   "MKEY" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "0" ,   "MKEY" ,   "0");
   by = Math.round(  536 );
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    42,   "+" ,   "MKEY" ,   "+");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    42,   "-" ,   "MKEY" ,   "-");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    42,   "*" ,   "MKEY" ,   "*");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    42,   "/" ,   "MKEY" ,   "/");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    42,   "DEL" ,   "MBKSP" ,   "");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    42,   "HNT" ,   "HINT" ,   "");
   if ( mathlerOver ==   1) {
      submitLbl = "NEW MATHLER";
   } else {
      submitLbl = "SUBMIT GUESS";
   }
   await sub_RegisterBtn(  8,    586,    344,    44,    submitLbl,   "MSUBMIT" ,   "");
}
async function sub_InitMagicPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var baseSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var tmpSq = QB.initArray([{l: 1,u: 3},{l: 1,u: 3}], 0);  /* INTEGER */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var rot = 0;  /* INTEGER */ var flipH = 0;  /* INTEGER */ 
   var startVal = 0;  /* INTEGER */ var stepVal = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   1]).value = Math.round(  7 );
   QB.arrayValue(baseSq, [ 1 ,   2]).value = Math.round(  0 );
   QB.arrayValue(baseSq, [ 1 ,   3]).value = Math.round(  5 );
   QB.arrayValue(baseSq, [ 2 ,   1]).value = Math.round(  2 );
   QB.arrayValue(baseSq, [ 2 ,   2]).value = Math.round(  4 );
   QB.arrayValue(baseSq, [ 2 ,   3]).value = Math.round(  6 );
   QB.arrayValue(baseSq, [ 3 ,   1]).value = Math.round(  3 );
   QB.arrayValue(baseSq, [ 3 ,   2]).value = Math.round(  8 );
   QB.arrayValue(baseSq, [ 3 ,   3]).value = Math.round(  1 );
   var ___v3175385 = 0; ___l8263782: for ( rot=  1; (1 > 0) ? ( rot <= (QB.func_Int( QB.func_Rnd() *  4))) : ( rot >= (QB.func_Int( QB.func_Rnd() *  4)));  rot+=1) { if (QB.halted()) { return; } ___v3175385++;   if (___v3175385 % 100 == 0) { await QB.autoLimit(); }
      var ___v8605088 = 0; ___l9123558: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8605088++;   if (___v8605088 % 100 == 0) { await QB.autoLimit(); }
         var ___v385013 = 0; ___l57350: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v385013++;   if (___v385013 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ c ,   4 -  r]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v7617713 = 0; ___l2223679: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v7617713++;   if (___v7617713 % 100 == 0) { await QB.autoLimit(); }
         var ___v8632429 = 0; ___l580509: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8632429++;   if (___v8632429 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   } 
   flipH = Math.round( (QB.func_Int( QB.func_Rnd() *  2)) );
   if ( flipH ==   1) {
      var ___v6048559 = 0; ___l530748: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v6048559++;   if (___v6048559 % 100 == 0) { await QB.autoLimit(); }
         var ___v2346954 = 0; ___l7731820: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2346954++;   if (___v2346954 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(tmpSq, [ r ,   4 -  c]).value = Math.round( QB.arrayValue(baseSq, [ r ,   c]).value );
         } 
      } 
      var ___v11517 = 0; ___l6381800: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v11517++;   if (___v11517 % 100 == 0) { await QB.autoLimit(); }
         var ___v2803614 = 0; ___l3794606: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v2803614++;   if (___v2803614 % 100 == 0) { await QB.autoLimit(); }
            QB.arrayValue(baseSq, [ r ,   c]).value = Math.round( QB.arrayValue(tmpSq, [ r ,   c]).value );
         } 
      } 
   }
   startVal = Math.round( (QB.func_Int( QB.func_Rnd() *  9))  +  1 );
   stepVal = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
   magicTarget = Math.round(  3 * ( startVal +  4 *  stepVal) );
   idx = Math.round(  0 );
   var ___v7231807 = 0; ___l1576762: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v7231807++;   if (___v7231807 % 100 == 0) { await QB.autoLimit(); }
      var ___v5779386 = 0; ___l6218210: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5779386++;   if (___v5779386 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(magicSol, [ r ,   c]).value = Math.round(  startVal + QB.arrayValue(baseSq, [ r ,   c]).value  *  stepVal );
         idx = Math.round(  idx +  1 );
         QB.arrayValue(magicPool, [ idx]).value = Math.round(  startVal + ( idx -  1)  *  stepVal );
         QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v5952226 = 0; ___l4409701: while ( givenCnt < 3) { if (QB.halted()) { return; }___v5952226++;   if (___v5952226 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  3))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(magicGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(magicSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   magicSelR = Math.round(  1 );
   magicSelC = Math.round(  1 );
   var ___v1709449 = 0; ___l899237: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v1709449++;   if (___v1709449 % 100 == 0) { await QB.autoLimit(); }
      var ___v6339401 = 0; ___l9200076: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v6339401++;   if (___v6339401 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            magicSelR = Math.round(  r );
            magicSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearMagicInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v8343439 = 0; ___l7962809: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v8343439++;   if (___v8343439 % 100 == 0) { await QB.autoLimit(); }
      var ___v4390036 = 0; ___l8323986: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v4390036++;   if (___v4390036 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round( QB.arrayValue(magicSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(magicGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawMagicUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
   QB.sub__PrintString( 58 ,   122,   "MAGIC SUM = "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + " (all lines)");
   sz = Math.round(  68 );
   var ___v5901692 = 0; ___l43815: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5901692++;   if (___v5901692 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  144 + ( r -  1)  * ( sz +  4) );
      var ___v8337163 = 0; ___l6745419: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v8337163++;   if (___v8337163 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  74 + ( c -  1)  * ( sz +  4) );
         if (QB.arrayValue(magicGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "MAGIC_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v4731498 = 0; ___l3068157: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v4731498++;   if (___v4731498 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  1)  *  68 );
      await sub_RegisterBtn(  bx,    372,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   var ___v7556392 = 0; ___l9047505: for ( k=  6; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v7556392++;   if (___v7556392 % 100 == 0) { await QB.autoLimit(); }
      bx = Math.round(  8 + ( k -  6)  *  68 );
      await sub_RegisterBtn(  bx,    424,    62,    46,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))) ,   "MAGIC_NUM" ,   (QB.func__Trim( (QB.func_Str( QB.arrayValue(magicPool, [ k]).value)))));
   } 
   await sub_RegisterBtn(  8 +  4 *  68,    424,    62,    46,   "CLR" ,   "MAGIC_CLR" ,   "");
   await sub_RegisterBtn(  8,    484,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    484,    226,    48,   "CHECK MAGIC" ,   "MAGIC_CHK" ,   "");
}
async function sub_VerifyMagicSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var k = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var found = 0;  /* INTEGER */ 
   var used = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ var lineSum = 0;  /* LONG */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v5463350 = 0; ___l9534004: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5463350++;   if (___v5463350 % 100 == 0) { await QB.autoLimit(); }
      var ___v3972162 = 0; ___l8963766: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v3972162++;   if (___v3972162 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(magicGrid, [ r ,   c]).value );
         if ( v ==   0) {
            failReason = "Fill all 9 squares first.";
            break ___l8963766;
         }
         found = Math.round(  0 );
         var ___v1667194 = 0; ___l4293042: for ( k=  1; (1 > 0) ? ( k <=  9) : ( k >=  9);  k+=1) { if (QB.halted()) { return; } ___v1667194++;   if (___v1667194 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(magicPool, [ k]).value  ==   v & QB.arrayValue(used, [ k]).value  ==   0) {
               QB.arrayValue(used, [ k]).value = Math.round(  1 );
               found = Math.round(  1 );
               break ___l4293042;
            }
         } 
         if ( found ==   0) {
            failReason = "Duplicate/invalid "  + (QB.func__Trim( (QB.func_Str(  v))))  + ".";
            break ___l8963766;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l9534004;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5963989 = 0; ___l1409361: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v5963989++;   if (___v5963989 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ r ,   1]).value  + QB.arrayValue(magicGrid, [ r ,   2]).value  + QB.arrayValue(magicGrid, [ r ,   3]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l1409361;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v5008681 = 0; ___l2831720: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v5008681++;   if (___v5008681 % 100 == 0) { await QB.autoLimit(); }
         lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   c]).value  + QB.arrayValue(magicGrid, [ 2 ,   c]).value  + QB.arrayValue(magicGrid, [ 3 ,   c]).value );
         if ( lineSum !=   magicTarget) {
            failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + " (need "  + (QB.func__Trim( (QB.func_Str(  magicTarget))))  + ").";
            break ___l2831720;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   1]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   3]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Main diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      lineSum = Math.round( QB.arrayValue(magicGrid, [ 1 ,   3]).value  + QB.arrayValue(magicGrid, [ 2 ,   2]).value  + QB.arrayValue(magicGrid, [ 3 ,   1]).value );
      if ( lineSum !=   magicTarget) {
         failReason = "Anti-diag = "  + (QB.func__Trim( (QB.func_Str(  lineSum))))  + ".";
      }
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "MAGIC SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitMagicPuzzle();
      }
   }
}
async function sub_InitFutoPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var t = 0;  /* INTEGER */ 
   var rowOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var colOrder = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ var symMap = QB.initArray([{l: 1,u: 4}], 0);  /* INTEGER */ 
   var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v4772719 = 0; ___l7012343: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v4772719++;   if (___v4772719 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(rowOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(colOrder, [ i]).value = Math.round(  i );
      QB.arrayValue(symMap, [ i]).value = Math.round(  i );
   } 
   var ___v2905412 = 0; ___l2052503: for ( i=  4; ( - 1 > 0) ? ( i <=  2) : ( i >=  2);  i+= - 1) { if (QB.halted()) { return; } ___v2905412++;   if (___v2905412 % 100 == 0) { await QB.autoLimit(); }
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(rowOrder, [ i]).value );
      QB.arrayValue(rowOrder, [ i]).value = Math.round( QB.arrayValue(rowOrder, [ j]).value );
      QB.arrayValue(rowOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(colOrder, [ i]).value );
      QB.arrayValue(colOrder, [ i]).value = Math.round( QB.arrayValue(colOrder, [ j]).value );
      QB.arrayValue(colOrder, [ j]).value = Math.round(  t );
      j = Math.round( (QB.func_Int( QB.func_Rnd() *  i))  +  1 );
      t = Math.round( QB.arrayValue(symMap, [ i]).value );
      QB.arrayValue(symMap, [ i]).value = Math.round( QB.arrayValue(symMap, [ j]).value );
      QB.arrayValue(symMap, [ j]).value = Math.round(  t );
   } 
   var ___v3406774 = 0; ___l9144904: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3406774++;   if (___v3406774 % 100 == 0) { await QB.autoLimit(); }
      var ___v8683193 = 0; ___l3555124: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8683193++;   if (___v8683193 % 100 == 0) { await QB.autoLimit(); }
         t = Math.round( ((QB.arrayValue(rowOrder, [ r]).value  + QB.arrayValue(colOrder, [ c]).value  -  2)  %  4)  +  1 );
         QB.arrayValue(futoSol, [ r ,   c]).value = Math.round( QB.arrayValue(symMap, [ t]).value );
         QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v8048404 = 0; ___l3454627: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8048404++;   if (___v8048404 % 100 == 0) { await QB.autoLimit(); }
      var ___v4232283 = 0; ___l9417830: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v4232283++;   if (___v4232283 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r ,   c +  1]).value ) {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoHSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   var ___v1959940 = 0; ___l9895737: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v1959940++;   if (___v1959940 % 100 == 0) { await QB.autoLimit(); }
      var ___v5163643 = 0; ___l478633: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v5163643++;   if (___v5163643 % 100 == 0) { await QB.autoLimit(); }
         if (QB.func_Rnd() < 0.45) {
            if (QB.arrayValue(futoSol, [ r ,   c]).value  <QB.arrayValue(futoSol, [ r +  1 ,   c]).value ) {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  1 );
            } else {
               QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  2 );
            }
         } else {
            QB.arrayValue(futoVSign, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v1890038 = 0; ___l7260346: while ( givenCnt < 4) { if (QB.halted()) { return; }___v1890038++;   if (___v1890038 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(futoGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(futoSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   futoSelR = Math.round(  1 );
   futoSelC = Math.round(  1 );
   var ___v8465190 = 0; ___l7116562: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8465190++;   if (___v8465190 % 100 == 0) { await QB.autoLimit(); }
      var ___v6979934 = 0; ___l209710: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6979934++;   if (___v6979934 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            futoSelR = Math.round(  r );
            futoSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearFutoInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v2658041 = 0; ___l2532910: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v2658041++;   if (___v2658041 % 100 == 0) { await QB.autoLimit(); }
      var ___v169691 = 0; ___l8805475: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v169691++;   if (___v169691 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round( QB.arrayValue(futoSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(futoGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawFutoUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ var sz = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var signStr = '';  /* STRING */ 
   sz = Math.round(  52 );
   gap = Math.round(  21 );
   var ___v452766 = 0; ___l8532487: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v452766++;   if (___v452766 % 100 == 0) { await QB.autoLimit(); }
      gy = Math.round(  124 + ( r -  1)  * ( sz +  gap) );
      var ___v2104450 = 0; ___l540926: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2104450++;   if (___v2104450 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  45 + ( c -  1)  * ( sz +  gap) );
         if (QB.arrayValue(futoGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(futoGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    sz,    sz,    lbl,   "FUTO_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
         if ( c < 4) {
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  > 0) {
               if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1) {
                  signStr = "<";
               } else {
                  signStr = ">";
               }
               QB.sub_Color( (QB.func__RGB32(  255,    220,    110)) ,   (QB.func__RGB32(  18,    22,    30)));
               QB.sub__PrintString( gx +  sz +  6 ,   gy +  18,    signStr);
            }
         }
         if ( r < 4) {
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  > 0) {
               if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1) {
                  signStr = "^";
               } else {
                  signStr = "v";
               }
               QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  18,    22,    30)));
               QB.sub__PrintString( gx +  22 ,   gy +  sz +  3,    signStr);
            }
         }
      } 
   } 
   await sub_RegisterBtn(  8,    434,    62,    48,   "1" ,   "FUTO_NUM" ,   "1");
   await sub_RegisterBtn(  76,    434,    62,    48,   "2" ,   "FUTO_NUM" ,   "2");
   await sub_RegisterBtn(  144,    434,    62,    48,   "3" ,   "FUTO_NUM" ,   "3");
   await sub_RegisterBtn(  212,    434,    62,    48,   "4" ,   "FUTO_NUM" ,   "4");
   await sub_RegisterBtn(  280,    434,    72,    48,   "CLR" ,   "FUTO_CLR" ,   "");
   await sub_RegisterBtn(  8,    492,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    492,    226,    48,   "CHECK FUTO" ,   "FUTO_CHK" ,   "");
}
async function sub_VerifyFutoSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var v = 0;  /* INTEGER */ var mask = 0;  /* INTEGER */ var bit = 0;  /* INTEGER */ 
   var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v3905642 = 0; ___l3804868: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v3905642++;   if (___v3905642 % 100 == 0) { await QB.autoLimit(); }
      mask = Math.round(  0 );
      var ___v7540683 = 0; ___l4872240: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v7540683++;   if (___v7540683 % 100 == 0) { await QB.autoLimit(); }
         v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
         if ( v < 1 |  v > 4) {
            failReason = "Fill all cells (1-4) first.";
            break ___l4872240;
         }
         bit = Math.round(  2 **  ( v -  1) );
         if (( mask &  bit)  !=   0) {
            failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + ".";
            break ___l4872240;
         }
         mask = Math.round(  mask |  bit );
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l3804868;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v2074895 = 0; ___l4705644: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2074895++;   if (___v2074895 % 100 == 0) { await QB.autoLimit(); }
         mask = Math.round(  0 );
         var ___v4252435 = 0; ___l249736: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4252435++;   if (___v4252435 % 100 == 0) { await QB.autoLimit(); }
            v = Math.round( QB.arrayValue(futoGrid, [ r ,   c]).value );
            bit = Math.round(  2 **  ( v -  1) );
            if (( mask &  bit)  !=   0) {
               failReason = "Duplicate "  + (QB.func__Trim( (QB.func_Str(  v))))  + " in Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + ".";
               break ___l249736;
            }
            mask = Math.round(  mask |  bit );
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l4705644;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v1176956 = 0; ___l8537672: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1176956++;   if (___v1176956 % 100 == 0) { await QB.autoLimit(); }
         var ___v4437584 = 0; ___l3649120: for ( c=  1; (1 > 0) ? ( c <=  3) : ( c >=  3);  c+=1) { if (QB.halted()) { return; } ___v4437584++;   if (___v4437584 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '<' sign.";
               break ___l3649120;
            } else if (QB.arrayValue(futoHSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " violates '>' sign.";
               break ___l3649120;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l8537672;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v7242708 = 0; ___l9332324: for ( r=  1; (1 > 0) ? ( r <=  3) : ( r >=  3);  r+=1) { if (QB.halted()) { return; } ___v7242708++;   if (___v7242708 % 100 == 0) { await QB.autoLimit(); }
         var ___v8624083 = 0; ___l2602741: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v8624083++;   if (___v8624083 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   1 & QB.arrayValue(futoGrid, [ r ,   c]).value  >= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates '^' sign.";
               break ___l2602741;
            } else if (QB.arrayValue(futoVSign, [ r ,   c]).value  ==   2 & QB.arrayValue(futoGrid, [ r ,   c]).value  <= QB.arrayValue(futoGrid, [ r +  1 ,   c]).value ) {
               failReason = "Col "  + (QB.func__Trim( (QB.func_Str(  c))))  + " violates 'v' sign.";
               break ___l2602741;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l9332324;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FUTOSHIKI SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitFutoPuzzle();
      }
   }
}
async function sub_InitPyramidPuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var givenCnt = 0;  /* INTEGER */ var rPick = 0;  /* INTEGER */ var cPick = 0;  /* INTEGER */ 
   hintStage = Math.round(  0 );
   var ___v1273739 = 0; ___l6130736: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v1273739++;   if (___v1273739 % 100 == 0) { await QB.autoLimit(); }
      var ___v2076215 = 0; ___l9730839: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v2076215++;   if (___v2076215 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         QB.arrayValue(cellLocked, [ r ,   c]).value = Math.round(  0 );
      } 
   } 
   var ___v6898589 = 0; ___l3765064: for ( c=  1; (1 > 0) ? ( c <=  4) : ( c >=  4);  c+=1) { if (QB.halted()) { return; } ___v6898589++;   if (___v6898589 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(pyrSol, [ 4 ,   c]).value = Math.round( (QB.func_Int( QB.func_Rnd() *  5))  +  1 );
   } 
   var ___v3700839 = 0; ___l9772794: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v3700839++;   if (___v3700839 % 100 == 0) { await QB.autoLimit(); }
      var ___v529001 = 0; ___l6139725: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v529001++;   if (___v529001 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(pyrSol, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r +  1 ,   c]).value  + QB.arrayValue(pyrSol, [ r +  1 ,   c +  1]).value );
      } 
   } 
   givenCnt = Math.round(  0 );
   var ___v7453645 = 0; ___l9118375: while ( givenCnt < 4) { if (QB.halted()) { return; }___v7453645++;   if (___v7453645 % 100 == 0) { await QB.autoLimit(); }
      rPick = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      cPick = Math.round( (QB.func_Int( QB.func_Rnd() *  rPick))  +  1 );
      if (QB.arrayValue(cellLocked, [ rPick ,   cPick]).value  ==   0) {
         QB.arrayValue(cellLocked, [ rPick ,   cPick]).value = Math.round(  1 );
         QB.arrayValue(pyrGrid, [ rPick ,   cPick]).value = Math.round( QB.arrayValue(pyrSol, [ rPick ,   cPick]).value );
         givenCnt = Math.round(  givenCnt +  1 );
      }
   }
   pyrSelR = Math.round(  4 );
   pyrSelC = Math.round(  1 );
   var ___v4016171 = 0; ___l2012654: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v4016171++;   if (___v4016171 % 100 == 0) { await QB.autoLimit(); }
      var ___v6245400 = 0; ___l7838995: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v6245400++;   if (___v6245400 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   0) {
            pyrSelR = Math.round(  r );
            pyrSelC = Math.round(  c );
            return;
         }
      } 
   } 
}
async function sub_ClearPyramidInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ 
   var ___v9806998 = 0; ___l3276551: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v9806998++;   if (___v9806998 % 100 == 0) { await QB.autoLimit(); }
      var ___v8348197 = 0; ___l4218954: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v8348197++;   if (___v8348197 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(cellLocked, [ r ,   c]).value  ==   1) {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round( QB.arrayValue(pyrSol, [ r ,   c]).value );
         } else {
            QB.arrayValue(pyrGrid, [ r ,   c]).value = Math.round(  0 );
         }
      } 
   } 
}
async function sub_DrawPyramidUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var bw = 0;  /* INTEGER */ var bh = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var rowW = 0;  /* INTEGER */ var startX = 0;  /* INTEGER */ var gx = 0;  /* INTEGER */ var gy = 0;  /* INTEGER */ 
   var lbl = '';  /* STRING */ var k = 0;  /* INTEGER */ 
   bw = Math.round(  68 );
   bh = Math.round(  42 );
   gap = Math.round(  6 );
   var ___v8600335 = 0; ___l5740133: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8600335++;   if (___v8600335 % 100 == 0) { await QB.autoLimit(); }
      rowW = Math.round(  r *  bw + ( r -  1)  *  gap );
      startX = Math.round(  QB.func_Fix(QB.func_Cint(( SCR_W -  rowW)  ) / QB.func_Cint(   2)) );
      gy = Math.round(  126 + ( r -  1)  * ( bh +  5) );
      var ___v6301709 = 0; ___l1786696: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v6301709++;   if (___v6301709 % 100 == 0) { await QB.autoLimit(); }
         gx = Math.round(  startX + ( c -  1)  * ( bw +  gap) );
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  ==   0) {
            lbl = ".";
         } else {
            lbl = (QB.func__Trim( (QB.func_Str( QB.arrayValue(pyrGrid, [ r ,   c]).value))));
         }
         await sub_RegisterBtn(  gx,    gy,    bw,    bh,    lbl,   "PYR_SEL" ,   (QB.func__Trim( (QB.func_Str(  r *  10 +  c)))));
      } 
   } 
   var ___v9503238 = 0; ___l2409380: for ( k=  1; (1 > 0) ? ( k <=  5) : ( k >=  5);  k+=1) { if (QB.halted()) { return; } ___v9503238++;   if (___v9503238 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    326,    62,    42,   (QB.func__Trim( (QB.func_Str(  k)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k)))));
      await sub_RegisterBtn(  8 + ( k -  1)  *  68,    374,    62,    42,   (QB.func__Trim( (QB.func_Str(  k +  5)))) ,   "PYR_SET" ,   (QB.func__Trim( (QB.func_Str(  k +  5)))));
   } 
   await sub_RegisterBtn(  8,    424,    82,    44,   "-1" ,   "PYR_ADJ" ,   "-1");
   await sub_RegisterBtn(  95,    424,    82,    44,   "+1" ,   "PYR_ADJ" ,   "1");
   await sub_RegisterBtn(  182,    424,    82,    44,   "+5" ,   "PYR_ADJ" ,   "5");
   await sub_RegisterBtn(  269,    424,    83,    44,   "CLR" ,   "PYR_CLR" ,   "");
   await sub_RegisterBtn(  8,    482,    110,    48,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  126,    482,    226,    48,   "CHECK PYR" ,   "PYR_CHK" ,   "");
}
async function sub_VerifyPyramidSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var failReason = '';  /* STRING */ var ptsEarned = 0;  /* LONG */ 
   failReason = "";
   var ___v8319439 = 0; ___l8846053: for ( r=  1; (1 > 0) ? ( r <=  4) : ( r >=  4);  r+=1) { if (QB.halted()) { return; } ___v8319439++;   if (___v8319439 % 100 == 0) { await QB.autoLimit(); }
      var ___v2687216 = 0; ___l9268790: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v2687216++;   if (___v2687216 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(pyrGrid, [ r ,   c]).value  <=  0) {
            failReason = "Fill all 10 bricks first.";
            break ___l9268790;
         }
      } 
      if ((QB.func_Len(  failReason))  > 0) {
         break ___l8846053;
      }
   } 
   if ((QB.func_Len(  failReason))  ==   0) {
      var ___v2194964 = 0; ___l507500: for ( r=  3; ( - 1 > 0) ? ( r <=  1) : ( r >=  1);  r+= - 1) { if (QB.halted()) { return; } ___v2194964++;   if (___v2194964 % 100 == 0) { await QB.autoLimit(); }
         var ___v4544480 = 0; ___l3562625: for ( c=  1; (1 > 0) ? ( c <=  r) : ( c >=  r);  c+=1) { if (QB.halted()) { return; } ___v4544480++;   if (___v4544480 % 100 == 0) { await QB.autoLimit(); }
            if (QB.arrayValue(pyrGrid, [ r ,   c]).value  !=  QB.arrayValue(pyrGrid, [ r +  1 ,   c]).value  + QB.arrayValue(pyrGrid, [ r +  1 ,   c +  1]).value ) {
               failReason = "Row "  + (QB.func__Trim( (QB.func_Str(  r))))  + " brick "  + (QB.func__Trim( (QB.func_Str(  c))))  + " <> sum below.";
               break ___l3562625;
            }
         } 
         if ((QB.func_Len(  failReason))  > 0) {
            break ___l507500;
         }
      } 
   }
   if ((QB.func_Len(  failReason))  ==   0) {
      ptsEarned = Math.round(  150 - ( hintStage *  35) );
      if ( ptsEarned < 25) {
         ptsEarned = Math.round(  25 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "PYRAMID SOLVED! (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         statusMsg =  failReason + " (RETRY)";
      } else {
         statusMsg =  failReason + " -> NEW";
         await sub_InitPyramidPuzzle();
      }
   }
}
async function sub_InitPrimePuzzle() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var primes = QB.initArray([{l: 1,u: 9}], 0);  /* INTEGER */ 
   var k = 0;  /* INTEGER */ var prod = 0;  /* LONG */ 
   var minTgt = 0;  /* LONG */ var maxTgt = 0;  /* LONG */ 
   hintStage = Math.round(  0 );
   if ( primeFactorGoal < 3 |  primeFactorGoal > 6) {
      primeFactorGoal = Math.round(  3 );
   }
   QB.arrayValue(primes, [ 1]).value = Math.round(  2 );
   QB.arrayValue(primes, [ 2]).value = Math.round(  3 );
   QB.arrayValue(primes, [ 3]).value = Math.round(  5 );
   QB.arrayValue(primes, [ 4]).value = Math.round(  7 );
   QB.arrayValue(primes, [ 5]).value = Math.round(  11 );
   QB.arrayValue(primes, [ 6]).value = Math.round(  13 );
   QB.arrayValue(primes, [ 7]).value = Math.round(  17 );
   QB.arrayValue(primes, [ 8]).value = Math.round(  19 );
   QB.arrayValue(primes, [ 9]).value = Math.round(  23 );
   ___v1708192: { var ___v3219399 =  primeFactorGoal; 
      if (___v3219399 ==  3) {___v4576164: { 
      minTgt = Math.round(  24 );
      maxTgt = Math.round(  360 );
      } } else if (___v3219399 ==  4) {___v5344195: { 
      minTgt = Math.round(  120 );
      maxTgt = Math.round(  1800 );
      } } else if (___v3219399 ==  5) {___v1799256: { 
      minTgt = Math.round(  480 );
      maxTgt = Math.round(  6500 );
      } } else { ___v5531608: { 
      minTgt = Math.round(  1500 );
      maxTgt = Math.round(  25000 );
    }  } } 
   var ___v9388731 = 0; ___l6916950: do { if (QB.halted()) { return; }___v9388731++;   if (___v9388731 % 100 == 0) { await QB.autoLimit(); }
      prod = Math.round(  1 );
      var ___v8636526 = 0; ___l8964967: for ( k=  1; (1 > 0) ? ( k <=  primeFactorGoal) : ( k >=  primeFactorGoal);  k+=1) { if (QB.halted()) { return; } ___v8636526++;   if (___v8636526 % 100 == 0) { await QB.autoLimit(); }
         prod = Math.round(  prod * QB.arrayValue(primes, [(QB.func_Int( QB.func_Rnd() *  9))  +  1]).value );
      } 
   } while (( prod < minTgt |  prod > maxTgt))
   primeTarget = Math.round(  prod );
   await sub_ClearPrimeInputs();
}
async function sub_ClearPrimeInputs() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   primeCount = Math.round(  0 );
}
async function sub_DrawPrimeUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var prodStr = '';  /* STRING */ var curProd = 0;  /* LONG */ var facLbl = '';  /* STRING */ 
   curProd = Math.round(  1 );
   prodStr = "";
   var ___v7669907 = 0; ___l6296044: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v7669907++;   if (___v7669907 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
      if ( i > 1) {
         prodStr =  prodStr + " * ";
      }
      prodStr =  prodStr + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeFactors, [ i]).value))));
   } 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   176,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "FACTOR TARGET ("  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " primes):");
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   150,   (QB.func__Trim( (QB.func_Str(  primeTarget)))));
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   184, false,  SCR_W -  8 ,   238,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ( primeCount ==   0) {
      QB.sub__PrintString( 18 ,   203,   "Tap "  + (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " prime factors below...");
   } else {
      QB.sub__PrintString( 18 ,   203,   (QB.func_Left(  prodStr + " = "  + (QB.func__Trim( (QB.func_Str(  curProd)))) ,    40)));
   }
   await sub_RegisterBtn(  8,    252,    110,    48,   "2" ,   "PRIME_ADD" ,   "2");
   await sub_RegisterBtn(  125,    252,    110,    48,   "3" ,   "PRIME_ADD" ,   "3");
   await sub_RegisterBtn(  242,    252,    110,    48,   "5" ,   "PRIME_ADD" ,   "5");
   await sub_RegisterBtn(  8,    306,    110,    48,   "7" ,   "PRIME_ADD" ,   "7");
   await sub_RegisterBtn(  125,    306,    110,    48,   "11" ,   "PRIME_ADD" ,   "11");
   await sub_RegisterBtn(  242,    306,    110,    48,   "13" ,   "PRIME_ADD" ,   "13");
   await sub_RegisterBtn(  8,    360,    110,    48,   "17" ,   "PRIME_ADD" ,   "17");
   await sub_RegisterBtn(  125,    360,    110,    48,   "19" ,   "PRIME_ADD" ,   "19");
   await sub_RegisterBtn(  242,    360,    110,    48,   "23" ,   "PRIME_ADD" ,   "23");
   facLbl = (QB.func__Trim( (QB.func_Str(  primeFactorGoal))))  + " FAC";
   await sub_RegisterBtn(  8,    422,    82,    46,    facLbl,   "PRIME_FAC" ,   "");
   await sub_RegisterBtn(  95,    422,    82,    46,   "BKSP" ,   "PRIME_BKSP" ,   "");
   await sub_RegisterBtn(  182,    422,    82,    46,   "CLEAR" ,   "PRIME_CLR" ,   "");
   await sub_RegisterBtn(  269,    422,    83,    46,   "HINT" ,   "HINT" ,   "");
   await sub_RegisterBtn(  8,    480,    344,    54,   "CHECK PRIMES" ,   "PRIME_CHK" ,   "");
}
async function sub_VerifyPrimeSolution() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var curProd = 0;  /* LONG */ var ptsEarned = 0;  /* LONG */ 
   if ( primeCount ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Tap prime factors first!";
      return;
   }
   curProd = Math.round(  1 );
   var ___v6199337 = 0; ___l7366068: for ( i=  1; (1 > 0) ? ( i <=  primeCount) : ( i >=  primeCount);  i+=1) { if (QB.halted()) { return; } ___v6199337++;   if (___v6199337 % 100 == 0) { await QB.autoLimit(); }
      curProd = Math.round(  curProd * QB.arrayValue(primeFactors, [ i]).value );
   } 
   if ( curProd ==   primeTarget) {
      ptsEarned = Math.round(  100 + ( primeFactorGoal -  3)  *  30 - ( hintStage *  25) );
      if ( ptsEarned < 20) {
         ptsEarned = Math.round(  20 );
      }
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  ptsEarned );
      statusIsError = Math.round(  0 );
      statusMsg = "FACTORED! = "  + (QB.func__Trim( (QB.func_Str(  primeTarget))))  + " (+"  + (QB.func__Trim( (QB.func_Str(  ptsEarned))))  + " pts)";
      await sub_QueueWinChime();
      await sub_InitPrimePuzzle();
   } else {
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      if ( retryOnFail ==   1) {
         await sub_ClearPrimeInputs();
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> RETRY.";
      } else {
         statusMsg = "Product = "  + (QB.func__Trim( (QB.func_Str(  curProd))))  + " -> NEW.";
         await sub_InitPrimePuzzle();
      }
   }
}
async function sub_BuildFirst250Primes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var count = 0;  /* INTEGER */ var candidate = 0;  /* INTEGER */ var d = 0;  /* INTEGER */ var isP = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   candidate = Math.round(  2 );
   var ___v3025248 = 0; ___l7809270: while ( count < 250) { if (QB.halted()) { return; }___v3025248++;   if (___v3025248 % 100 == 0) { await QB.autoLimit(); }
      isP = Math.round(  1 );
      d = Math.round(  2 );
      var ___v7762 = 0; ___l4114985: while ( d *  d <=  candidate) { if (QB.halted()) { return; }___v7762++;   if (___v7762 % 100 == 0) { await QB.autoLimit(); }
         if (( candidate %  d)  ==   0) {
            isP = Math.round(  0 );
            break ___l4114985;
         }
         d = Math.round(  d +  1 );
      }
      if ( isP ==   1) {
         count = Math.round(  count +  1 );
         QB.arrayValue(primeList, [ count]).value = Math.round(  candidate );
      }
      candidate = Math.round(  candidate +  1 );
   }
}
async function sub_InitPrime250Mode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   p250Index = Math.round(  1 );
   p250Input = "";
   p250Streak = Math.round(  0 );
   p250ListOpen = Math.round(  0 );
   p250ListPage = Math.round(  0 );
   hintStage = Math.round(  0 );
}
async function sub_DrawPrime250UI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var bw = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var prevInfo = '';  /* STRING */ 
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  26,    36,    52)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   122, false,  SCR_W -  8 ,   184,   (QB.func__RGB32(  82,    165,    230)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   130,   "ENTER PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " OF 250");
   if ( p250Index > 1) {
      prevInfo = "Prev (#"  + (QB.func__Trim( (QB.func_Str(  p250Index -  1))))  + "): "  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ p250Index -  1]).value))))  + "  |  Streak: "  + (QB.func__Trim( (QB.func_Str(  p250Streak))));
   } else {
      prevInfo = "First prime (smallest > 1) | Streak: 0";
   }
   QB.sub_Color( (QB.func__RGB32(  255,    230,    110)) ,   (QB.func__RGB32(  26,    36,    52)));
   QB.sub__PrintString( 18 ,   154,   (QB.func_Left(  prevInfo,    40)));
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   192, false,  SCR_W -  8 ,   246,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  34,    42,    56)));
   if ((QB.func_Len(  p250Input))  ==   0) {
      QB.sub__PrintString( 18 ,   211,   "Type prime digits below...");
   } else {
      QB.sub__PrintString( 18 ,   211,    p250Input);
   }
   bw = Math.round(  64 );
   gap = Math.round(  6 );
   by = Math.round(  262 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "1" ,   "P250_DIG" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "2" ,   "P250_DIG" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "3" ,   "P250_DIG" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "4" ,   "P250_DIG" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "5" ,   "P250_DIG" ,   "5");
   by = Math.round(  314 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    46,   "6" ,   "P250_DIG" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    46,   "7" ,   "P250_DIG" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    46,   "8" ,   "P250_DIG" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    46,   "9" ,   "P250_DIG" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    46,   "0" ,   "P250_DIG" ,   "0");
   await sub_RegisterBtn(  8,    372,    82,    46,   "BKSP" ,   "P250_BKSP" ,   "");
   await sub_RegisterBtn(  95,    372,    82,    46,   "REVEAL" ,   "P250_REV" ,   "");
   await sub_RegisterBtn(  182,    372,    82,    46,   "LIST 250" ,   "P250_LIST_OPEN" ,   "");
   await sub_RegisterBtn(  269,    372,    83,    46,   "RESET" ,   "P250_RST" ,   "");
   await sub_RegisterBtn(  8,    430,    344,    56,   "CHECK PRIME #"  + (QB.func__Trim( (QB.func_Str(  p250Index)))) ,   "P250_CHK" ,   "");
}
async function sub_VerifyPrime250Entry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var guessVal = 0;  /* LONG */ var expectedVal = 0;  /* LONG */ 
   if ((QB.func_Len(  p250Input))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter a number first!";
      return;
   }
   guessVal = Math.round( (QB.func_Val(  p250Input)) );
   expectedVal = Math.round( QB.arrayValue(primeList, [ p250Index]).value );
   if ( guessVal ==   expectedVal) {
      p250Streak = Math.round(  p250Streak +  1 );
      solvedCount = Math.round(  solvedCount +  1 );
      scoreTotal = Math.round(  scoreTotal +  25 );
      statusIsError = Math.round(  0 );
      if ( p250Index < 250) {
         statusMsg = "CORRECT! #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " = "  + (QB.func__Trim( (QB.func_Str(  expectedVal))))  + " (+25 pts)";
         p250Index = Math.round(  p250Index +  1 );
         p250Input = "";
         await sub_QueueTone(  740,    45);
      } else {
         statusMsg = "ALL 250 PRIMES COMPLETED! (+25 pts)";
         p250Input = "";
         await sub_QueueWinChime();
      }
   } else {
      p250Streak = Math.round(  0 );
      statusIsError = Math.round(  1 );
      await sub_QueueTone(  220,    120);
      statusMsg = "Not "  + (QB.func__Trim( (QB.func_Str(  guessVal))))  + " -> try #"  + (QB.func__Trim( (QB.func_Str(  p250Index))))  + " again (or REVEAL).";
      p250Input = "";
   }
}
async function sub_DrawPrime250Overlay() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var startIdx = 0;  /* INTEGER */ var row = 0;  /* INTEGER */ var col = 0;  /* INTEGER */ var idx = 0;  /* INTEGER */ 
   var xPos = 0;  /* INTEGER */ var yPos = 0;  /* INTEGER */ var cellTxt = '';  /* STRING */ 
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  14,    18,    26)) , 'BF', undefined);
   QB.sub_Line(false,  6 ,   48, false,  SCR_W -  6 ,   SCR_H -  8,   (QB.func__RGB32(  110,    175,    235)) , 'B', undefined);
   startIdx = Math.round(  p250ListPage *  50 +  1 );
   QB.sub_Color( (QB.func__RGB32(  255,    224,    110)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 16 ,   58,   "FIRST 250 PRIMES (#"  + (QB.func__Trim( (QB.func_Str(  startIdx))))  + "-#"  + (QB.func__Trim( (QB.func_Str(  startIdx +  49))))  + ")");
   QB.sub_Color( (QB.func__RGB32(  235,    242,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   var ___v7794232 = 0; ___l6718469: for ( row=  0; (1 > 0) ? ( row <=  9) : ( row >=  9);  row+=1) { if (QB.halted()) { return; } ___v7794232++;   if (___v7794232 % 100 == 0) { await QB.autoLimit(); }
      yPos = Math.round(  84 +  row *  44 );
      var ___v7367097 = 0; ___l7818286: for ( col=  0; (1 > 0) ? ( col <=  4) : ( col >=  4);  col+=1) { if (QB.halted()) { return; } ___v7367097++;   if (___v7367097 % 100 == 0) { await QB.autoLimit(); }
         idx = Math.round(  startIdx +  col *  10 +  row );
         xPos = Math.round(  12 +  col *  68 );
         cellTxt = (QB.func__Trim( (QB.func_Str(  idx))))  + ":"  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(primeList, [ idx]).value))));
         QB.sub__PrintString( xPos ,   yPos,    cellTxt);
      } 
   } 
   QB.sub_Color( (QB.func__RGB32(  165,    210,    250)) ,   (QB.func__RGB32(  14,    18,    26)));
   QB.sub__PrintString( 272 ,   548,   "Pg "  + (QB.func__Trim( (QB.func_Str(  p250ListPage +  1))))  + "/5");
   if ( p250ListPage > 0) {
      await sub_RegisterBtn(  14,    576,    92,    46,   "PREV" ,   "P250_LIST_PREV" ,   "");
   }
   if ( p250ListPage < 4) {
      await sub_RegisterBtn(  114,    576,    96,    46,   "NEXT" ,   "P250_LIST_NEXT" ,   "");
   }
   await sub_RegisterBtn(  236,    576,    110,    46,   "CLOSE" ,   "P250_LIST_CLOSE" ,   "");
}
async function sub_InitBomberDefaults() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   bSubMode = Math.round(  0 );
   bProdRangeMode = Math.round(  0 );
   bMinFac = Math.round(  10 );
   bMaxFac = Math.round(  20 );
   bFixedTbl = Math.round(  17 );
   bEditField = Math.round(  0 );
   bRootDeg = Math.round(  2 );
   bRootMaxVal = Math.round(  400 );
   bReplayFails = Math.round(  0 );
   bFailCount = Math.round(  0 );
   bStreakHits = Math.round(  0 );
   bBombSpeed =  0.10;
   bPaused = Math.round(  0 );
   bBulletActive = Math.round(  0 );
   bBulletIsDud = Math.round(  0 );
   bDudPopTimer = Math.round(  0 );
   bFxTimer = Math.round(  0 );
   await sub_SpawnBomberSortie();
}
async function func_BomberRootMin(deg/*INTEGER*/) {
if (QB.halted()) { return; }; deg = Math.round(deg); 
var BomberRootMin = null;
/* implicit variables: */ 
   var p = 0;  /* LONG */ var k = 0;  /* INTEGER */ 
   p = Math.round(  1 );
   var ___v3974540 = 0; ___l1732748: for ( k=  1; (1 > 0) ? ( k <=  deg) : ( k >=  deg);  k+=1) { if (QB.halted()) { return; } ___v3974540++;   if (___v3974540 % 100 == 0) { await QB.autoLimit(); }
      p = Math.round(  p *  2 );
   } 
   if ( p < 100) {
      BomberRootMin = Math.round(  100 );
   } else {
      BomberRootMin = Math.round(  p );
   }
return BomberRootMin;
}
async function sub_EnforceBomberBounds() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var rMin = 0;  /* LONG */ 
   if ( bMinFac < 2) {
      bMinFac = Math.round(  2 );
   }
   if ( bMinFac > 50) {
      bMinFac = Math.round(  50 );
   }
   if ( bMaxFac < bMinFac) {
      bMaxFac = Math.round(  bMinFac );
   }
   if ( bMaxFac > 99) {
      bMaxFac = Math.round(  99 );
   }
   if ( bFixedTbl < 2) {
      bFixedTbl = Math.round(  2 );
   }
   if ( bFixedTbl > 50) {
      bFixedTbl = Math.round(  50 );
   }
   if ( bRootDeg < 2) {
      bRootDeg = Math.round(  2 );
   }
   if ( bRootDeg > 9) {
      bRootDeg = Math.round(  9 );
   }
   rMin = Math.round( (await func_BomberRootMin(  bRootDeg)) );
   if ( bRootMaxVal < rMin) {
      bRootMaxVal = Math.round(  rMin );
   }
   if ( bRootMaxVal > 1000000) {
      bRootMaxVal = Math.round(  1000000 );
   }
}
async function sub_SpawnBomberSortie() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var a = 0;  /* LONG */ var b = 0;  /* LONG */ var k = 0;  /* INTEGER */ var baseRoot = 0;  /* LONG */ var powVal = 0;  /* LONG */ 
   var minRoot = 0;  /* LONG */ var maxRoot = 0;  /* LONG */ var rMin = 0;  /* LONG */ 
   await sub_EnforceBomberBounds();
   bInputStr = "";
   bBulletActive = Math.round(  0 );
   bBulletIsDud = Math.round(  0 );
   bBombDropped = Math.round(  0 );
   bCurrentIsFail = Math.round(  0 );
   if (QB.func_Rnd() < 0.5) {
      bPlaneDir = Math.round(  1 );
      bPlaneX =  24;
      bDropX =  85 + (QB.func_Int( QB.func_Rnd() *  190));
   } else {
      bPlaneDir = Math.round(  - 1 );
      bPlaneX =  SCR_W -  24;
      bDropX =  85 + (QB.func_Int( QB.func_Rnd() *  190));
   }
   if ( bReplayFails ==   1 &  bFailCount > 0) {
      bBombLabel = QB.arrayValue(bFailLabel, [ 1]).value;
      bBombAnswer = Math.round( QB.arrayValue(bFailAns, [ 1]).value );
      bCurrentIsFail = Math.round(  1 );
      bBombX =  bDropX;
      bBombY =  146;
      return;
   }
   if ( bSubMode ==   0) {
      if ( bProdRangeMode ==   0) {
         a = Math.round(  bMinFac + (QB.func_Int( QB.func_Rnd() * ( bMaxFac -  bMinFac +  1))) );
         b = Math.round(  bMinFac + (QB.func_Int( QB.func_Rnd() * ( bMaxFac -  bMinFac +  1))) );
      } else {
         a = Math.round(  bFixedTbl );
         b = Math.round(  2 + (QB.func_Int( QB.func_Rnd() *  19)) );
         if (QB.func_Rnd() < 0.5) {
            var ___v8107929 = [ a,   b]; QB.sub_Swap(___v8107929);  a = ___v8107929[0];    b = ___v8107929[1];
         }
      }
      bBombLabel = "("  + (QB.func__Trim( (QB.func_Str(  a))))  + "x"  + (QB.func__Trim( (QB.func_Str(  b))))  + ")";
      bBombAnswer = Math.round(  a *  b );
   } else {
      rMin = Math.round( (await func_BomberRootMin(  bRootDeg)) );
      minRoot = Math.round(  2 );
      var ___v789729 = 0; ___l2506469: while ( 1) { if (QB.halted()) { return; }___v789729++;   if (___v789729 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  1 );
         var ___v7672512 = 0; ___l5878305: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v7672512++;   if (___v7672512 % 100 == 0) { await QB.autoLimit(); }
            powVal = Math.round(  powVal *  minRoot );
         } 
         if ( powVal >=  rMin) {
            break ___l2506469;
         }
         minRoot = Math.round(  minRoot +  1 );
      }
      maxRoot = Math.round(  minRoot );
      var ___v9336799 = 0; ___l485083: while ( 1) { if (QB.halted()) { return; }___v9336799++;   if (___v9336799 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  1 );
         var ___v6788525 = 0; ___l5288365: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v6788525++;   if (___v6788525 % 100 == 0) { await QB.autoLimit(); }
            powVal = Math.round(  powVal * ( maxRoot +  1) );
         } 
         if ( powVal > bRootMaxVal |  maxRoot >=  999) {
            break ___l485083;
         }
         maxRoot = Math.round(  maxRoot +  1 );
      }
      baseRoot = Math.round(  minRoot + (QB.func_Int( QB.func_Rnd() * ( maxRoot -  minRoot +  1))) );
      powVal = Math.round(  1 );
      var ___v1112362 = 0; ___l3598469: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v1112362++;   if (___v1112362 % 100 == 0) { await QB.autoLimit(); }
         powVal = Math.round(  powVal *  baseRoot );
      } 
      if ( bRootDeg ==   2) {
         bBombLabel = "sqrt("  + (QB.func__Trim( (QB.func_Str(  powVal))))  + ")";
      } else {
         bBombLabel = (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "rt("  + (QB.func__Trim( (QB.func_Str(  powVal))))  + ")";
      }
      bBombAnswer = Math.round(  baseRoot );
   }
   bBombX =  bDropX;
   bBombY =  146;
}
async function sub_AddBomberFail(lbl/*STRING*/,ans/*LONG*/) {
if (QB.halted()) { return; }; ans = Math.round(ans); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v351598 = 0; ___l9114509: for ( i=  1; (1 > 0) ? ( i <=  bFailCount) : ( i >=  bFailCount);  i+=1) { if (QB.halted()) { return; } ___v351598++;   if (___v351598 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(bFailLabel, [ i]).value  ==   lbl) {
         return;
      }
   } 
   if ( bFailCount < 40) {
      bFailCount = Math.round(  bFailCount +  1 );
      QB.arrayValue(bFailLabel, [ bFailCount]).value =  lbl;
      QB.arrayValue(bFailAns, [ bFailCount]).value = Math.round(  ans );
   }
}
async function sub_RemoveFirstBomberFail() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   if ( bFailCount <=  0) {
      return;
   }
   var ___v1427086 = 0; ___l284740: for ( i=  1; (1 > 0) ? ( i <=  bFailCount -  1) : ( i >=  bFailCount -  1);  i+=1) { if (QB.halted()) { return; } ___v1427086++;   if (___v1427086 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(bFailLabel, [ i]).value = QB.arrayValue(bFailLabel, [ i +  1]).value;
      QB.arrayValue(bFailAns, [ i]).value = Math.round( QB.arrayValue(bFailAns, [ i +  1]).value );
   } 
   bFailCount = Math.round(  bFailCount -  1 );
}
async function sub_UpdateBomberFrame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var groundY = 0;  /* SINGLE */ 
   groundY =  354;
   if ( bFxTimer > 0) {
      bFxTimer = Math.round(  bFxTimer -  1 );
   }
   if ( bDudPopTimer > 0) {
      bDudPopTimer = Math.round(  bDudPopTimer -  1 );
   }
   if ( bPaused ==   1) {
      return;
   }
   bPlaneX =  bPlaneX +  bPlaneDir *  2.2;
   if ( bBombDropped ==   0) {
      if (( bPlaneDir ==   1 &  bPlaneX >=  bDropX)  | ( bPlaneDir ==   - 1 &  bPlaneX <=  bDropX) ) {
         bBombDropped = Math.round(  1 );
         bBombX =  bPlaneX;
         bBombY =  146;
      }
   }
   if ( bBombDropped ==   1 & ( bBulletActive ==   0 |  bBulletIsDud ==   1) ) {
      bBombY =  bBombY +  bBombSpeed;
      if ( bBombY >=  groundY) {
         bFxType = Math.round(  2 );
         bFxX =  bBombX;
         bFxY =  groundY;
         bFxTimer = Math.round(  24 );
         bStreakHits = Math.round(  0 );
         statusIsError = Math.round(  1 );
         statusMsg = "IMPACT! "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
         await sub_AddBomberFail(  bBombLabel,    bBombAnswer);
         await sub_QueueTone(  150,    180);
         await sub_SpawnBomberSortie();
         return;
      }
   }
   if ( bBulletActive ==   1) {
      bBulletY =  bBulletY -  14;
      if ( bBulletY <=  bBombY +  8) {
         bBulletActive = Math.round(  0 );
         if ( bBulletIsDud ==   0) {
            bFxType = Math.round(  1 );
            bFxX =  bBombX;
            bFxY =  bBombY;
            bFxTimer = Math.round(  22 );
            solvedCount = Math.round(  solvedCount +  1 );
            scoreTotal = Math.round(  scoreTotal +  50 );
            bStreakHits = Math.round(  bStreakHits +  1 );
            if (( bStreakHits %  10)  ==   0) {
               bBombSpeed =  bBombSpeed +  0.10;
               if ( bBombSpeed > .55) {
                  bBombSpeed =  .55;
               }
            }
            if ( bCurrentIsFail ==   1) {
               await sub_RemoveFirstBomberFail();
            }
            statusIsError = Math.round(  0 );
            statusMsg = "INTERCEPT! "  +  bBombLabel + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))))  + " (+50)";
            await sub_QueueWinChime();
            await sub_SpawnBomberSortie();
         } else {
            bBulletIsDud = Math.round(  0 );
            bDudPopTimer = Math.round(  14 );
            statusIsError = Math.round(  1 );
            statusMsg = "DUD! Bullet bounced off bomb!";
            await sub_QueueTone(  210,    75);
         }
      }
   }
}
async function sub_CheckBomberAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var guessVal = 0;  /* LONG */ 
   if ( bPaused ==   1) {
      statusIsError = Math.round(  1 );
      statusMsg = "Unpause first to fire!";
      return;
   }
   if ( bBulletActive ==   1) {
      return;
   }
   if ( bBombDropped ==   0) {
      bBombDropped = Math.round(  1 );
      bBombX =  bPlaneX;
      bBombY =  146;
   }
   if ((QB.func_Len(  bInputStr))  > 0) {
      guessVal = Math.round( (QB.func_Val(  bInputStr)) );
   } else {
      guessVal = Math.round(  -  1 );
   }
   if ( guessVal ==   bBombAnswer) {
      bBulletActive = Math.round(  1 );
      bBulletIsDud = Math.round(  0 );
      bBulletY =  342;
      await sub_QueueTone(  880,    45);
   } else {
      bBulletActive = Math.round(  1 );
      bBulletIsDud = Math.round(  1 );
      bBulletY =  342;
      bInputStr = "";
      await sub_QueueTone(  310,    40);
   }
}
async function sub_DrawBomberUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var turretX = 0;  /* SINGLE */ var bw = 0;  /* INTEGER */ var by = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   var subLbl = '';  /* STRING */ var replayLbl = '';  /* STRING */ var cfg1Lbl = '';  /* STRING */ var cfg2Lbl = '';  /* STRING */ 
   var boxW = 0;  /* INTEGER */ var bx = 0;  /* INTEGER */ var r = 0;  /* SINGLE */ 
   var ansLine = '';  /* STRING */ var typedVal = 0;  /* LONG */ var powCheck = 0;  /* DOUBLE */ var k = 0;  /* INTEGER */ 
   QB.sub_Line(false,  8 ,   120, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  14,    22,    36)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   120, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  72,    110,    155)) , 'B', undefined);
   QB.sub_Line(false,  8 ,   354, false,  SCR_W -  8 ,   364,   (QB.func__RGB32(  58,    92,    62)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   354, false,  SCR_W -  8 ,   354,   (QB.func__RGB32(  120,    210,    130)), undefined, undefined);
   if ( bPlaneX >=  14 &  bPlaneX <=  SCR_W -  14) {
      QB.sub_Line(false,  bPlaneX -  18 ,   132, false,  bPlaneX +  18 ,   138,   (QB.func__RGB32(  180,    205,    235)) , 'BF', undefined);
      if ( bPlaneDir ==   1) {
         QB.sub_Line(false,  bPlaneX +  18 ,   132, false,  bPlaneX +  26 ,   138,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
         QB.sub_Line(false,  bPlaneX -  18 ,   126, false,  bPlaneX -  12 ,   132,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
      } else {
         QB.sub_Line(false,  bPlaneX -  26 ,   132, false,  bPlaneX -  18 ,   138,   (QB.func__RGB32(  255,    210,    90)) , 'BF', undefined);
         QB.sub_Line(false,  bPlaneX +  12 ,   126, false,  bPlaneX +  18 ,   132,   (QB.func__RGB32(  140,    175,    220)) , 'BF', undefined);
      }
   }
   if ( bBombDropped ==   0) {
      turretX =  bPlaneX;
   } else {
      turretX =  bBombX;
   }
   if ( turretX < 24) {
      turretX =  24;
   }
   if ( turretX > SCR_W -  24) {
      turretX =  SCR_W -  24;
   }
   QB.sub_Line(false,  turretX -  16 ,   344, false,  turretX +  16 ,   353,   (QB.func__RGB32(  90,    185,    235)) , 'BF', undefined);
   QB.sub_Line(false,  turretX -  4 ,   332, false,  turretX +  4 ,   344,   (QB.func__RGB32(  220,    240,    255)) , 'BF', undefined);
   if ( bBombDropped ==   1) {
      boxW = Math.round( (QB.func_Len(  bBombLabel))  *  8 +  12 );
      bx = Math.round(  bBombX - QB.func_Fix(QB.func_Cint(  boxW ) / QB.func_Cint(   2)) );
      if ( bx < 12) {
         bx = Math.round(  12 );
      }
      if ( bx +  boxW > SCR_W -  12) {
         bx = Math.round(  SCR_W -  12 -  boxW );
      }
      QB.sub_Line(false,  bx ,   bBombY -  10, false,  bx +  boxW ,   bBombY +  10,   (QB.func__RGB32(  165,    48,    48)) , 'BF', undefined);
      QB.sub_Line(false,  bx ,   bBombY -  10, false,  bx +  boxW ,   bBombY +  10,   (QB.func__RGB32(  255,    195,    110)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  165,    48,    48)));
      QB.sub__PrintString( bx +  6 ,   bBombY -  8,    bBombLabel);
   }
   if ( bBulletActive ==   1) {
      if ( bBulletIsDud ==   0) {
         QB.sub_Line(false,  turretX -  3 ,   bBulletY -  8, false,  turretX +  3 ,   bBulletY +  4,   (QB.func__RGB32(  110,    255,    230)) , 'BF', undefined);
      } else {
         QB.sub_Line(false,  turretX -  2 ,   bBulletY -  6, false,  turretX +  2 ,   bBulletY +  3,   (QB.func__RGB32(  170,    175,    185)) , 'BF', undefined);
      }
   }
   if ( bDudPopTimer > 0) {
      QB.sub_Circle(false,  bBombX ,   bBombY +  10,   ( 15 -  bDudPopTimer)  *  0.9 ,  (QB.func__RGB32(  180,    185,    195)));
   }
   if ( bFxTimer > 0) {
      r = ( 25 -  bFxTimer)  *  1.6;
      if ( bFxType ==   1) {
         QB.sub_Circle(false,  bFxX ,   bFxY,    r ,  (QB.func__RGB32(  110,    255,    220)));
         QB.sub_Circle(false,  bFxX ,   bFxY,    r *  0.6 ,  (QB.func__RGB32(  255,    235,    120)));
      } else {
         QB.sub_Circle(false,  bFxX ,   bFxY,    r ,  (QB.func__RGB32(  255,    90,    45)));
         QB.sub_Circle(false,  bFxX ,   bFxY,    r *  0.65 ,  (QB.func__RGB32(  255,    200,    60)));
      }
   }
   if ( bPaused ==   1) {
      QB.sub_Line(false,  115 ,   224, false,  245 ,   254,   (QB.func__RGB32(  30,    36,    48)) , 'BF', undefined);
      QB.sub_Line(false,  115 ,   224, false,  245 ,   254,   (QB.func__RGB32(  255,    210,    90)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    210,    90)) ,   (QB.func__RGB32(  30,    36,    48)));
      QB.sub__PrintString( 148 ,   231,   "PAUSED");
   }
   QB.sub_Line(false,  8 ,   370, false,  SCR_W -  8 ,   396,   (QB.func__RGB32(  28,    36,    48)) , 'BF', undefined);
   QB.sub_Line(false,  8 ,   370, false,  SCR_W -  8 ,   396,   (QB.func__RGB32(  82,    200,    128)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  28,    36,    48)));
   if ((QB.func_Len(  bInputStr))  ==   0) {
      ansLine = "Answer: _   (Streak: "  + (QB.func__Trim( (QB.func_Str(  bStreakHits))))  + ")";
   } else {
      typedVal = Math.round( (QB.func_Val(  bInputStr)) );
      if ( bSubMode ==   0) {
         ansLine = "Answer: "  +  bInputStr + " = "  + (QB.func__Trim( (QB.func_Str(  bBombAnswer))));
      } else {
         powCheck =  1;
         var ___v7407750 = 0; ___l9549730: for ( k=  1; (1 > 0) ? ( k <=  bRootDeg) : ( k >=  bRootDeg);  k+=1) { if (QB.halted()) { return; } ___v7407750++;   if (___v7407750 % 100 == 0) { await QB.autoLimit(); }
            powCheck =  powCheck *  typedVal;
         } 
         if ( powCheck <=  999999999) {
            ansLine = "Answer: "  +  bInputStr + " ("  +  bInputStr + "^"  + (QB.func__Trim( (QB.func_Str(  bRootDeg))))  + "="  + (QB.func__Trim( (QB.func_Str( (QB.func_Int(  powCheck +  0.5))))))  + ")";
         } else {
            ansLine = "Answer: "  +  bInputStr + " (too large)";
         }
      }
   }
   QB.sub__PrintString( 16 ,   375,   (QB.func_Left(  ansLine,    40)));
   if ( bSubMode ==   0) {
      subLbl = "SUB:PRODUCT";
   } else {
      subLbl = "SUB:ROOTS";
   }
   if ( bReplayFails ==   1) {
      replayLbl = "Re-Play Fails?("  + (QB.func__Trim( (QB.func_Str(  bFailCount))))  + ")ON";
   } else {
      replayLbl = "Re-Play Fails?("  + (QB.func__Trim( (QB.func_Str(  bFailCount))))  + ")";
   }
   await sub_RegisterBtn(  8,    402,    136,    34,    subLbl,   "BMB_SUB" ,   "");
   await sub_RegisterBtn(  150,    402,    202,    34,    replayLbl,   "BMB_REPLAY" ,   "");
   if ( bSubMode ==   0) {
      if ( bProdRangeMode ==   0) {
         cfg1Lbl = "MIN:"  + (QB.func__Trim( (QB.func_Str(  bMinFac))));
         cfg2Lbl = "MAX:"  + (QB.func__Trim( (QB.func_Str(  bMaxFac))));
      } else {
         cfg1Lbl = "TBL:"  + (QB.func__Trim( (QB.func_Str(  bFixedTbl))));
         cfg2Lbl = "x 2..20";
      }
      await sub_RegisterBtn(  8,    442,    74,    34,   "RNG/TBL" ,   "BMB_RNGMODE" ,   "");
      await sub_RegisterBtn(  86,    442,    76,    34,    cfg1Lbl,   "BMB_SEL0" ,   "");
      await sub_RegisterBtn(  166,    442,    76,    34,    cfg2Lbl,   "BMB_SEL1" ,   "");
      await sub_RegisterBtn(  248,    442,    48,    34,   "-" ,   "BMB_DEC" ,   "");
      await sub_RegisterBtn(  302,    442,    50,    34,   "+" ,   "BMB_INC" ,   "");
   } else {
      cfg1Lbl = "Root:"  + (QB.func__Trim( (QB.func_Str(  bRootDeg))));
      cfg2Lbl = "MAX:"  + (QB.func__Trim( (QB.func_Str(  bRootMaxVal))));
      await sub_RegisterBtn(  8,    442,    92,    34,    cfg1Lbl,   "BMB_ROOT_CYC" ,   "");
      await sub_RegisterBtn(  106,    442,    136,    34,    cfg2Lbl,   "BMB_SEL1" ,   "");
      await sub_RegisterBtn(  248,    442,    48,    34,   "-" ,   "BMB_DEC" ,   "");
      await sub_RegisterBtn(  302,    442,    50,    34,   "+" ,   "BMB_INC" ,   "");
   }
   bw = Math.round(  53 );
   gap = Math.round(  5 );
   by = Math.round(  482 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    44,   "1" ,   "BMB_DIG" ,   "1");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    44,   "2" ,   "BMB_DIG" ,   "2");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    44,   "3" ,   "BMB_DIG" ,   "3");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    44,   "4" ,   "BMB_DIG" ,   "4");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    44,   "5" ,   "BMB_DIG" ,   "5");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    44,   "DEL" ,   "BMB_BKSP" ,   "");
   by = Math.round(  532 );
   await sub_RegisterBtn(  8 +  0 * ( bw +  gap) ,    by,    bw,    44,   "6" ,   "BMB_DIG" ,   "6");
   await sub_RegisterBtn(  8 +  1 * ( bw +  gap) ,    by,    bw,    44,   "7" ,   "BMB_DIG" ,   "7");
   await sub_RegisterBtn(  8 +  2 * ( bw +  gap) ,    by,    bw,    44,   "8" ,   "BMB_DIG" ,   "8");
   await sub_RegisterBtn(  8 +  3 * ( bw +  gap) ,    by,    bw,    44,   "9" ,   "BMB_DIG" ,   "9");
   await sub_RegisterBtn(  8 +  4 * ( bw +  gap) ,    by,    bw,    44,   "0" ,   "BMB_DIG" ,   "0");
   await sub_RegisterBtn(  8 +  5 * ( bw +  gap) ,    by,    bw,    44,   "FIRE" ,   "BMB_FIRE" ,   "");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   if ( btnCount >=  MAX_BTNS) {
      return;
   }
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetBtnColor(act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; 
var GetBtnColor = null;
/* implicit variables: */ 
   var p = 0;  /* INTEGER */ 
   ___v2945157: { var ___v6530832 =  act; 
      if (___v6530832 == "PAGE") {___v6726475: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6530832 == "MODE") {___v3184645: { 
      if ((QB.func_Val(  prm))  ==   appMode) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6530832 == "SOUND") {___v9778763: { 
      if ( soundMuted ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  145,    52,    52)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      }
      } } else if (___v6530832 == "RETRY_TOGGLE") {___v3965524: { 
      if ( retryOnFail ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v6530832 == "NEW") {___v3872893: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v6530832 == "POOL") {___v3622832: { 
      if (QB.arrayValue(poolUsed, [(QB.func_Val(  prm))]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    42,    54)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      }
      } } else if (___v6530832 == "OP") {___v5331877: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6530832 == "BKSP"  || ___v6530832 ==   "CLR"  || ___v6530832 ==   "MBKSP"  || ___v6530832 ==   "CAGE_CLR"  || ___v6530832 ==   "CROSS_CLR"  || ___v6530832 ==   "MAGIC_CLR"  || ___v6530832 ==   "FUTO_CLR"  || ___v6530832 ==   "PYR_CLR"  || ___v6530832 ==   "PRIME_BKSP"  || ___v6530832 ==   "PRIME_CLR"  || ___v6530832 ==   "P250_BKSP"  || ___v6530832 ==   "P250_RST"  || ___v6530832 ==   "BMB_BKSP") {___v9203153: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  148,    54,    54)) );
      } } else if (___v6530832 == "NEW"  || ___v6530832 ==   "NONO_SIZE"  || ___v6530832 ==   "PRIME_FAC"  || ___v6530832 ==   "P250_LIST_OPEN") {___v4969087: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      } } else if (___v6530832 == "HINT"  || ___v6530832 ==   "P250_REV") {___v2407004: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } } else if (___v6530832 == "CHECK"  || ___v6530832 ==   "MSUBMIT"  || ___v6530832 ==   "CAGE_CHK"  || ___v6530832 ==   "CROSS_CHK"  || ___v6530832 ==   "OTHER_CHK"  || ___v6530832 ==   "MAGIC_CHK"  || ___v6530832 ==   "FUTO_CHK"  || ___v6530832 ==   "PYR_CHK"  || ___v6530832 ==   "PRIME_CHK"  || ___v6530832 ==   "P250_CHK"  || ___v6530832 ==   "BMB_FIRE") {___v5261098: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  34,    138,    76)) );
      } } else if (___v6530832 == "BMB_SUB"  || ___v6530832 ==   "BMB_RNGMODE"  || ___v6530832 ==   "BMB_ROOT_CYC") {___v3070276: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6530832 == "BMB_PAUSE") {___v4903362: { 
      if ( bPaused ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  45,    102,    165)) );
      }
      } } else if (___v6530832 == "BMB_SPD_DN"  || ___v6530832 ==   "BMB_SPD_UP"  || ___v6530832 ==   "BMB_SPD_RST") {___v497245: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      } } else if (___v6530832 == "BMB_REPLAY") {___v9811176: { 
      if ( bReplayFails ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  178,    118,    28)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6530832 == "BMB_SEL0") {___v5457640: { 
      if ( bEditField ==   0) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6530832 == "BMB_SEL1") {___v2128477: { 
      if ( bEditField ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  48,    58,    76)) );
      }
      } } else if (___v6530832 == "MAGIC_SEL") {___v8160278: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   magicSelR & ( p %  10)  ==   magicSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6530832 == "CAGE_SEL") {___v1306940: { 
      p = Math.round( (QB.func_Val(  prm)) );
      var cr = 0;  /* INTEGER */ var cc = 0;  /* INTEGER */ var cid = 0;  /* INTEGER */ 
      cr = Math.round(   QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) );
      cc = Math.round(  p %  10 );
      if (QB.arrayValue(cellLocked, [ cr ,   cc]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ( cr ==   cageSelR &  cc ==   cageSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         cid = Math.round( QB.arrayValue(cageId, [ cr ,   cc]).value  %  4 );
         ___v3817894: { var ___v15758 =  cid; 
            if (___v15758 ==  0) {___v9500718: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    42,    56)) );
            } } else if (___v15758 ==  1) {___v559548: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  46,    40,    62)) );
            } } else if (___v15758 ==  2) {___v4936157: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  34,    52,    56)) );
            } } else { ___v3522029: { 
            GetBtnColor = Math.round( (QB.func__RGB32(  52,    46,    40)) );
          }  } } 
      }
      } } else if (___v6530832 == "CROSS_SEL") {___v9492318: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   crossSelR & ( p %  10)  ==   crossSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6530832 == "OTHER_CELL") {___v5772735: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if (QB.arrayValue(otherGrid, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   100)) ,   p %  100]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    145,    195)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6530832 == "PRIME_ADD") {___v6232632: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  50,    98,    152)) );
      } } else if (___v6530832 == "PYR_ADJ") {___v1324499: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } } else if (___v6530832 == "FUTO_SEL") {___v3509225: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   futoSelR & ( p %  10)  ==   futoSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6530832 == "PYR_SEL") {___v3949064: { 
      p = Math.round( (QB.func_Val(  prm)) );
      if (QB.arrayValue(cellLocked, [  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)) ,   p %  10]).value  ==   1) {
         GetBtnColor = Math.round( (QB.func__RGB32(  34,    128,    72)) );
      } else if ((  QB.func_Fix(QB.func_Cint(p ) / QB.func_Cint(   10)))  ==   pyrSelR & ( p %  10)  ==   pyrSelC) {
         GetBtnColor = Math.round( (QB.func__RGB32(  50,    110,    175)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  36,    44,    58)) );
      }
      } } else if (___v6530832 == "MKEY") {___v3522492: { 
      if ( prm ==  "+"  |  prm ==  "-"  |  prm ==  "*"  |  prm ==  "/" ) {
         GetBtnColor = Math.round( (QB.func__RGB32(  78,    62,    138)) );
      } else {
         GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
      }
      } } else { ___v6498375: { 
      GetBtnColor = Math.round( (QB.func__RGB32(  54,    64,    82)) );
    }  } } 
return GetBtnColor;
}
async function sub_QueueTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingToneFreq = Math.round(  freqHz );
   pendingToneDur = Math.round(  durMs );
}
async function sub_QueueWinChime() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   pendingWinChime = Math.round(  3 );
}
async function sub_EmitTone(freqHz/*INTEGER*/,durMs/*INTEGER*/) {
if (QB.halted()) { return; }; freqHz = Math.round(freqHz); durMs = Math.round(durMs); 
/* implicit variables: */ 
   if ( soundMuted ==   1) {
      return;
   }
   //-------- BEGIN JS native code block --------
        try {
            if (!window._tnsAudioCtx) {
                var AC = window.AudioContext || window.webkitAudioContext;
                if (AC) { window._tnsAudioCtx = new AC(); }
            }
            var ctx = window._tnsAudioCtx;
            if (ctx) {
                if (ctx.state === "suspended") { ctx.resume(); }
                var osc = ctx.createOscillator(); var g = ctx.createGain();
                var now = ctx.currentTime; var d = durMs / 1000.0;
                osc.type = "sine"; osc.frequency.setValueAtTime(freqHz, now);
                g.gain.setValueAtTime(0.001, now);
                g.gain.exponentialRampToValueAtTime(0.18, now + 0.006);
                g.gain.exponentialRampToValueAtTime(0.001, now + d);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now); osc.stop(now + d);
            }
        } catch (e) {}
//-------- END JS native code block --------
}

}