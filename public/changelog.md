 # Changelog
- v1.0.0
- index.html script.js style.css 
- added playlist
- used tabs
- added add song via yt link
- v1.1.0
- changed whole thing from local storage to indexed.db
- made improvements to code v1.1.1
- changed ui v1.2.0
- added dark light mode v1.3.0
- added timer function v2.0.0
- added exact time to stop timer function v2.1.0
- V3.0.0
- added speed v3.1.0
- added volume v3.2.0
- made the progress bar show numbers at side v3.3.0
- moved the whole import thing into the modify library modal v4.0.0
- improved and fixed the ui v4.1.0
- added import export v5.0.0
- made import not be hardcoded but actually can look through filelist.txt v6.0.0
- fixed the import song custom bug by adding import songs 1by 1 v6.0.1
- added ripoff spotify logo v6.1.1
- made it such that if you cannot find what you search for it will auto open for you in youtube v7.0.0
- made a lot of quality improvements such that pressing enter can replace pressing buttons v7.1.0
- added toggle location of the ui elements as changing volume could bring up an annoying display that blocks middle v7.2.0
- added hide control bar v7.3.0
- critical flaw where if you reload page with control bar not active it will crash the page for good unless browser detail cleared v7.3.1
- finally made the default theme dark v7.3.2
- changed logos v7.4.0
- added the nice little indicator to how long you listened to v7.5.0
- finally made a lot of things indexed.db instead of localstorage v7.5.1
- Changed ui a bit v7.5.2
- added lyric player and lyric maker html files v7.5.2
- make it look a lot better in mobile v7.6.0
- made a lot of changes to optimize power consumption v7.6.1
- also added cleanup function to cleanup eventlisteners to prevent leaks  v8.0.0
- fixed random bug that will break the control bar when the toggle position is pressed when toggle visibility is off v8.0.1
- moved the buttons v8.1.0
- finally added hotkeys ad right left space k -= pl r v9.0.0
- improved playlist modification v9.1.0
- fixed bug where pressing add in a song with an "'" in its name would not work took so long to find the issue was html v9.2.0
- added library is empty message to look better v9.2.1
- added next song v9.3.0
- and made pressing loop make next song the same to give more indication to loop v9.4.0

- made importing look better also made it not take 5 seconds v9.5.0
- added a lot of preset imports had to manually do them one by one and find their yt links v10.0.0
- added favorites such that they are always on top in library v10.1.0
- made it such that double tapping the song list will allow for editing of song details v11.0.0
- also added a youtube thumbnail preview link in song modification modal v11.1.0
- fixed the import again change it to using commas v11.1.1
- added the lyrics player and lyric maker files. that might get used in future
- changed the ui cos search songs too fat v11.2.0

- made the youtube thumbnail preview when pasted into the youtube url column v11.3.0
- changed playback quality to 144p v11.3.1

- made the speed change ui look a lot better and transparent made highlighting less opaque v11.3.2
- finally decided to play alert message before deleting playlists v11.3.3
- made playlists show how many songs they have v11.4.0
- added playlist loop v12.0.0
- and end of playlist message v12.1.0
- made css have animations v12.2.0
- added title change so the name of the song will be after the title of the song and if its too long it will move v12.3.0
- made the timer not bug out when inputting incredibly high numbers v12.4.0
- added drag and drop to change position of playlist songs instead of having to delete all of them to rearrange v12.5.0
- holding down a playlist now actually changes its position by drag v12.6.0
- changed the whole style.css such that it will look good in half screen full screen and mobile mobile part is a lie v13.0.0
- made it such that listening time wont increase when your not playing a song v13.0.1
- finally added my own watermark v13.1.0
- made watermark invisible when using dark modev13.1.1
- made the x button for the playlist sidebar not collide with the timer button  v13.1.2
- made it such that you can repeat songs in playlist finally removed the exception also fixed the bug of repeating songs jumping back in playlist v13.2.0
- redid the hotkeys such that the volume can be changed with -= by fine adjustment while the up and down arrow will change it by a lot v13.3.0
- made it such that pressing the name of the playlist in the playlist modification can change it v13.4.0
- optimized the code v13.4.1
- timer now instead will show an about:blank page since it cant close and it will also not show in history so there will be no trace in the back arrow v13.5.0
- removed like 300 lines of useless comments v13.5.1
- made it easier to double click v13.5.2
- added instructions v13.5.3
- made css have animations v13.5.4
- made it such that new people with no songs in their playlist will be shown helper which introduce them v14.0.0
- timer now shows end time v14.1.0
- added war thunder and a few more preset playlists v14.1.1
- improved organization by putting all the event listeners etc together 14.2.0
- improved the cleanup cos i forgot for the event listeners i added after v14.2.1
- a lot faster loading time v14.2.2
- yay 10 irl users
- optimized code by improving the robustness of functions v14.2.3
- added console logs everywhere v14.2.4
- written my own changelog from console v14.2.5
- Made my own favicon and title v14.3.0
- Designed an even better favicon with chatgpt v14.4.0
- added disguises so the website title can be changed to chatgpt deepseek office 365 whatsapp gmail newtab v15.0.0
- when b is pressed it can now cycle through the disguises so others cant find the source of the music v15.1.0
- improved css as the elements are still quite big and unaligneda v15.2.0
- also increased element size v15.3.0
- made css have animations v15.3.1
- updated favicon cos it looks trash v15.4.0
- Made the progress bar so much smoother v15.4.1
- finally disabled chrome touch actions and hand gestures v15.4.2
- improved cleanup by cleaning up a few event listeners i missed v15.4.3
- the improved cleanup broke the playlist drag cos i forgot v15.4.4
- critical error cannot fix playlist drag cos i just cant cos i named the progress drag as well
- rewinded whole thing to before change v15.4.1
- new progress bar very bugged ill do someother features instead
- added the whole new discovery system with recommendations random 3 and recent, the recent is bugged v16
- renamed to your picks 3 random from your fav suggested 3 random recenly listened to recently played playlist v16.0.1
- redid the whole html rearranged whole thing v17
- put the discover more in the same appcontainer spent 5 hours v17.1.0
- repositioned it next to the library tabs and playlist tabs v17.2.0
- moved the timer into the app container v17.3.0
- moved the timer next to the theme v17.4.0
- adjusted the styles  v17.5.0
- hardcoded distances by eye so they look good v17.6.0
- added feature such that if app is half screen the discover more gets hidden v17.7.0
- hardcoded even more css make discovery feature smaller and more compact v18.0.0
- fixed the bugged lyric player
- Lyric update v19.0.0
- apparently the issue was with lyric maker notation where the lyric was just timestamped when it finished and not when it just started
- fixed the logic of the lyric maker
- improved lyric player made it auto centering
- finally integrated it 
- made new lyrics tab
- made lyrics html and js
- made the lyrics to be edited in the editor settings
- made the lyrics to be saved in indexed.db
- implimented lyric play
- added new cleanup v19.0.1
- slight issue lyrics wont render when played from playlist v19.1.0
- fixed the issue took way too long apparently i written from library only and not playlist cases When a song plays from a playlist the lyrics don't show up because the lyrics data is stored in the library version of the song, not in the playlist copy of the song v19.2.0
- now changed hotkeys a bit pressing tab will also toggle playlist v19.3.0
- made some lyric timings v19.4.0
- make pressing q cycle through tabs added helper function as well v19.5.0
- so frustrating made a lot of changes but they crashed the site and idk why
- added one useless button that says add lyrics now ill make it have use in future v19.6.0
- now the buttons works but the style and the models are a bit bugged v19.7.0
- fixed the way the recently played songs are stored in indexed.db v19.7.1
- fixed how they load on startup v19.7.2
- fixed so now they show 3 songs in the recently played v19.7.3
- made the recentlyplayed open a modal v19.7.4
- made it save 20 songs in recently played v19.7.5
- author added v20.0.0
- fixed the whole cleanup function incase the siteis closed when the modal is still open v20.0.1
- made pressing recently played and your picks refresh their individual sections hard to pull off v20.1.0
- added the lyric library model when rightclicked the lyric tab v20.2.0
- made Set Timer to Close App word be white instead of dark green v20.2.1
- optimized performance and power v20.3.0
- databases saved together v20.3.1
- added debouncing and better rerendering and only resorts the list when needed v20.3.2
-much faster dom updates v20.3.3
-  reduced useless function called v20.3.4
-fixed bug since i forgot to contents in loadplaylists efore deleting ensure fav playlist v20.4.0
- added sync favonload as replacement v20.5.0
- added 3 buttons. allow duplicates delete duplicates and reverse playlist v20.6.0
- added randomize playlist shuffle. very hardto get css right v20.7.0
- fixed major bug where I forgot to update how savelyrics work after i added author. v20.8.0
- simple change where i just allowed seraching for author in the playlist edit model will also show up the author's song v20.9.0
- modified import library so it can import author as well v20.10.0
- autofills empty name if link is pasted in v21.0.0
- accepeted youtu.be/ link shorterners. when extracting url v21.1.0
- forgot to say i added a couple of premade imports v21.2.0
- added a dropdown menu so export can keep up with import that was very difficult v22.0.0
- added the export library to text, export songs w playlist those are easy v22.1.0
- reorganized export file structure v22.1.1
- export playlist added was so hard v23.0.0
- opens select playlist to export v23.1.0
- improved select playlist to export style as it wasnt visible in light mode v23.2.0
- works
- lyrics all done v24.0.0
- moved buttons playlist modification to bottom below the results v24.1.0
- improved cleanup but cleanup is still leaking a lot v24.2.0
- improved update progress bar still it wont work for mobile v24.3.0
-tried to add user setting failed 
- fixed import cos theres a few duplicate issues v24.3.1
- also fixed the issue in styles. v24.3.2
- added queue v25.0.0
- need to fix leaking memory 
- fixed issue where load song library isnt working after i updated the export and import the last time v25.1.0
- fixed issue where pressing n opens the queue even if text box is active v25.2.0
- made right clicking the song in the addtional details sidebar add to queue v25.3.0
- added visual indication v25.4.0
- fixed the button remove from queue not working v25.5.0
- changed button name from add lyrics to transcribe lyrics v25.5.1
- plan to add "use youtube transcription." button which will extract the yotuube transcription.
- added autoplay html logic and css v26.0.0
- fixed the issue where the autoplay button will disappear slower than the rest just removed the animation. v26.0.1
- a lot of bugs but added kareoke full screen lyrics mode. with youtube video on side or full screen lyrics v27.0.0
- made the lyric fullscreen render better v27.0.1
- spent 5 hours trying to fix issue of ytplayer not rendering nothign worked just renamed a bunch of functions due to confusion
- added crystal castles playlists v27.1.0
- added right click name of song in control bar to copy to clipboard v27.2.0
- added such that playing next song will now add it to playlist. v27.3.0
- added version indicator. v27.4.0
- added tooltip hover showing latest changes. v27.5.0
- added changelog modal after clicking. all of these are connected directly to this file. v27.6.0
- added visitor counter class and uses iframe. developmental v27.7.0
- added visitor counter class and its description. production v27.8.0
- spent 2 hours trying to make the css look good and the counter in place. made the counter unclickable v27.9.0
- fixed embed cycling website choice. added desmos and timeanddate. since ctl+c is used i moved hotkey c to hotkey n. v27.10.0
- added usersettings nothing inside yet v27.11.0
- Adde themes in settings that work can customize almost all colours v28.0.0
- added debounce saving and reduced dom updates and less frequent display updates to listening time display v28.0.1
- added ads will add button to disable them, will add feature such that toggling hiding will change size of ads v29.0.0
- added theme custom import export. added new customizable things, added a new nice looking default style v29.1.0
- made it such that toggling control bar visible will change the height of the ad banner.  v29.2.0
- seperated and formatted settings. v29.3.0
- posted this as a project launch on product hunt.
- added feedback form and made it connect to discord webhook using zapier so i can quickly see feedback on discord. v29.4.0
- added discover more setting section and content. v30.0.0
- made welcome message appear after 1 second only v30.0.1
- posted this on r/internet is beutiful for the first time v30.0.1
- redid the whole lyric maker and styles and logic and added import lyrics by youtube transcript subtitles. v31.0.0
- tried to add music identitfication. however all the apis used are very bad.v31.0.0
- fixed play logic and playplaylist logic fixed recently played song as well v31.1.0
- made a join discord server button and a discord server v31.2.0
- heavily bugged the website
- added visualizer and visualizer settings not fixed bugs v31.3.0
- emergency bugfix v31.3.1
- emergency bugfixes v31.3.2
-emergency bugfixes v31.3.3
- not ideal but emergency bugfixes worked v31.3.4
- emergency bug fixes
- bug fully fixed v31.3.5
- redid the watermark so it will also link to my github. v31.4.0
- emergency bug fixes v31.4.1
- finally issue solved once and for all v31.4.2
- fixed issue where visualizer settings are not saved. v31.5.0
- tried to add supabase v31.5.1
- added a lot of experimental supabase. I will work on implimenting a song discovery system and songs hosted on supabase for the next few days. reworking the current confusing import layout. v31.5.2
- implimented supabase, will redesign new user experience better in future. v32.0.0
- made it such that lyrics without timestamps can be accepted just without highlighting or autoscroll. v32.1.0
- new welcome message redid, adding songs becomes more intuitive. added more buttons to open the find songs modal v32.2.0
- fixed import export theme bug v32.3.0
- changed colour of playlist name to primary text colour v32.4.0
- fixed visualizer on load bug. made visualizer move less when not playing and generate less particles as well. v32.5.0
- fixed setting slider css v32.5.1
- added some on hover title hints v32.6.0
- added some new playlists v32.7.0
- might not be able to make big changes due to being very busy, in the meantime ill add some playlists v32.7.0
- added some music artists v32.7.1
- added new setting: sort library by time added/ alphabetical order. v33.0.0
- added reverse library button in setting new setting. v33.1.0
- AI enabled playlist generator and more in find more section v34.0.0
- AI automatically listens to prompts and generate a list of youtube url and made easy import of the songs you want.
- Choose how many, what author, and what songs required to be included.
- Used google gemini and youtube api v3
- very reliable for large artists, less reliable for small authors.
- allow copy and paste and import.
- changed styles a bit. v34.0.1
- added required songs. v34.1.0
- added regenerate songs v34.2.0
- made it make playlist v34.3.0
- added 6 youtube api keys and logic to cycle through when limits are up to ensure that service is always avalible. v34.4.0
- AI enabled playlist generator to search the web and return urls and playlists based on your prompt v34.4.0
- added admin login into the main site. v35.0.0
- admins can modify add songs and import songs into global library. v35.1.0
- admins can manage global library and playlists. v35.2.0
- fixed input fields so google passwords wont incorrectly autofill email into the search bar v35.3.0
- changed styles a bit v35.3.1
- easily upgraded counter to https so mixed content warning will not show in console v35.3.2
- made cors policy more straightforward and stops fetching ads instead of blocking them on browser level v35.3.3
- added html elements for import subtitles and automatic subtitle extraction with supadata youtube subtitle import. it currently has 100 requests / month v35.4.0
- made it such that pasting links into the library searchbar will shorttcut and autofill the modify library model. v35.5.0
- added playing current song indicator and changed html structure of additional details. v36.0.0
- changed css drastically v36.1.0
- made it not write unknown artist but make song name bigger v36.1.1
- forgot to make current song change when playing nextsong or play song from playlist so done that v36.1.2
- fixed styles and made it a bit more compact v36.1.3
- added autofill to global library import to ai generated playlists v36.2.0
- added styles for the new buttons. v36.3.0
- pressing enter after library search will result in playing of top search result. v36.4.0
- fixed styles v36.5.0
- fixed html display error v36.6.0
- displays individual songs as well v37.0.0
- made convert transcript to lyrics remove useless transcripts like music or applause v37.1.0
- added random recommendation songs. v38.0.0
- added top song of the week. supabase, section and html. css a bit bugged. and very resource intensive v38.1.0
- css fixed took 3 hours v38.2.0
- added limit to 10 results to save supabase resources. v38.3.0
- fixed ai generation yapping. v38.3.1
- when control bar is visible you can scroll more down. v38.4.0
- optimized code v38.4.1
- changed styles a bit, glass mode coming v38.4.2
- changed colour of now playing section header. v38.4.3
- updated difficult code from the recently played modal such that it is in the html as well. v38.4.4
- added remove functionality from the recently played v38.5.0
- fixed but where ui is not updating after clicking remove button v38.5.1
- instead of app timer closing website, you can now toggle between options of closing website or stopping music. v39.0.0
- removed import selection. only custom now since the global library system and supabase replaced the old one. v39.1.0
- revamped import modal looks. made it not generated by js and instead used html. v39.2.0
- fixed bug where the import field starts out with spaces v39.2.1
- added search bar for playlists and search results. v39.3.0
- hidden create playlist field. v39.4.0
- added + button to expand and show create playlist v39.5.0
- stopped using image.bb as image hosting for favicon. Uploaded svg files. v40.0.0
- svg files contribute to better loading speed and reliablity. v40.0.1
- the favicons now change colours based on the themes you chose. v40.1.0
- fixing a bug where the custom theme will use default values instead of what user selected v40.1.1
- spent 2 hours fixing bug. favicon will now follow accent color. v40.2.0
- if accent color is too dark it will be detected and brightness autoincreased in favicon only v40.3.0
- now added header and twitter tags so it will display info when link is pasted on those websites. v41.0.0
- fixed styles a bit in the create playlist tab. v41.1.0
- removed cluttered look for playlists. updated styles as well v41.2.1
- removed the edit and delete buttons in normal look. it will only show when edit mode is toggled on v41.3.0
- every playlist card can now be clicked anywhere or held down to be reordered anywhere for better user experience. v41.4.0
- working on right click to add to queue. v41.4.0
- customizable hotkey mappings and its respective settings tab v42.0.0
- spent a whole afternoon fixing bugs and transfering all keybinds v42.1.0
- changed styles to look better v42.2.0
-changed timer action layout and styles. v42.3.0
- bugfix where playnextnonskipped song will not update the recently played song . v42.3.1
- changed styles for keybind settings v42.3.2
- various bugfixes. v42.3.3
- fixed transcript lyrics not saving bug. v42.3.4
- many changes, reduced clutter by adding a dropdown of modify library to remove the non essential. v43.0.0
- made clicking on the song name also play it. v43.1.0
- made playing a playlist show its name, last youtube thumbnail and the songname. v43.2.0
- made it also appear in recently played song. v43.3.0
- various bug fixes. v43.3.1
- fixed unaligned styles of dropdown. v43.4.0
- fixed some tooltip displays so they display the right messages v43.5.0
- onplayerstate change loop no longer reloads the whole video, it just sets video time to 0 and continue. this saves significant resources v43.5.1
- plan some changes, like a music cover v43.5.1
- reordered formatted code v43.5.2
- fixed bugs where playing the playlist wont update current song display v43.5.3
- reformatted all the code v43.5.4
- huge update. Beta feature. Update discord custom rich presence v44.0.0
- rewritten the changelog.md so maybe someone will join. v44.0.1
- massive update fully implimented. you can now show your songs in discord rich presence with the help of the download. v44.1.0
- better cleanup for discord rp v44.1.1
- made version changelog reverse so newest updates on top. v44.2.0
- improved the download cpu usage. v44.2.1
- improved dom update frequency to increase battery life v44.2.2
- working on improving battery life by stopping dom updates when you are not in the tab v44.2.2
- added ping.html so uptimerobot can keep the supabase project alive. v44.2.3
- updated all initialization chain so that playing the song immediately after pageload will not trigger an error. v44.2.4
- added minimize additional detail section button, and added hotkey to toggle visibility v44.3.0
- on startup it will ensure the control bar spacer is visible v44.4.0
- made DOM not update to save power consumption and battery when the website tab is not focused. so visualizer and bar will stop moving until tab is refocused v45.0.0
- fixed annoying bug when holding the progress bar will cause you to focus on it, causing the hotkeys to fail to register. now it will autounfocus and still work when focused. v45.1.0
- huge overhaul: Optimized startup performance by loading settings values before initializing UI elements, no more error from undefined element references and reducing redundant library rendering. loading speed is 20 times faster. v45.2.0
- fixed all console bugs. v45.2.1
- added debounce to playpause so it will feel lesslaggy v45.2.2
- made save library and save playlists 30% faster from more efficient practices. v45.2.3
- fixed search filter resetting after modifying the library so search terms now persist when adding, removing or editing songs v45.2.4
- added event listener delegation. much lower memory usage. 5000+ event listeners -> 1 event listener in library. 99.9%+ more efficient. v45.2.5
- Optimized library search to only render matching songs instead of rendering all songs then hiding non matches. thus it will be 98% faster in filtering songs. measurements shown 10ms : 550ms for 1000 songs sample size. Search filters before rendering thus - dom operations. v45.2.6
-added debounce to library search. will prevent excessive rendering quickly when search terms are typed fast. v45.2.7
- added more cases for the autofill so it will be more accurate. v45.2.8
- added even more cases. it is now quite comprehensive v45.2.9
- made the welcome modal show immediately after library loads instead of after a set timer of 1s which may trigger inconsistencies and errors. v45.2.10
- made autofill use youtube channel name if author is not present. v45.3.0
- few bug fixes. v45.3.1
- playlist sidebar modes officially implimented with all bug fixes. expanded mode vs overlay mode v46.0.0
- changed z index of overlay mode such that it will be under control bar. v46.1.0
- fixed how the sidebar in expanded mode will not disappear when closed. v46.2.0
- fixed how when expanded mode is used, and page refreshed. the appcontainer formatting does not return to normal. v46.3.0
- fixed how the playlist in expanded mode does not disappear when no playlist is playing. v46.4.0
- added spacers to both playlists. that counteracts the control bar blocking so all content remains accessible. v46.5.0
- allows website to run the discord rich presence directly by adding specified path and testing if sweetescape:// protocol is registered. so the app can be run from the website. v46.6.0
- improved detection and stopped triggering false positives for downloads v46.7.0
- numerous optimization changes v46.8.0
- made it cache script and css for faster page load v47.0.0
- reverted changes v46.8.0
- cleaned up css. remove redundent stuff. v46.8.1
- fixed global library mass import v46.8.2
- more fixes to the global library import v46.8.3
- script.js initialization improved v46.8.4
- added more api keys so the gemini will never run out of usage v46.9.0
- added a hit counter to ping.html so i could observe the supabase getting pinged so it wont sleep. v46.9.1
-Added billboard hot 100. v47.0.0
- billboard will be synced every day by automated robot using billboard.html. v47.1.0
- billboard.html created as bot terminal to update all songs from billboard hot 100 and to use youtube api to get the urls to display the thumbnail. v47.2.0
- Removed all top songs of the week mentions and replaced with billboard hot 100. v47.3.0
- added loadbillboard hot 100 top 3 method to check supabase for top songs. v47.4.0
- added methods in relation to the billboard. v47.5.0
- added styles. v47.6.0
- created new sql table for hot 100 containing all information and will be updated daily. v47.7.0
- updated billboard.html to be more efficient and use less cpu and memory. by making it only shift existing songs and not delete them. v47.8.0
-  stopped it from updating songs that dont need change v47.8.1
-  style.css changes. v47.9.0
-  fullscreened modal. v47.9.1
-  made margins all smaller to fit more song cards. v47.9.2
-  made more boxy. v47.9.3
-  thumbnail is more rectangular and larger. v47.9.4
-  increased size of arrow. v47.9.5
-  reduced lag while scrolling. v47.9.6
-  increased song name size v47.9.7
-  Changed the loading process to only load the data when clicked and modal opened. by creating a new table which only has the top 3 . v47.10.0
-  added subtext to the url of billboard.com charts hot-100. v47.10.1
-  made it such that when adding more data or moving, the ids on supabase doesnt change. v47.10.2
-  removed margins to fit more cards v47.10.3
-  made visible by changing to accent colour when hovering. v47.10.4
-  Updated billboard hot 100 updator. to save resources even more v47.10.5 
- need to allow sections to disappear completely in the additional section v47.10.5
- fixed a few workflow bugs. v47.10.6
- made workflow autocommit update message to v47.10.7
- made commited file have time and date. v47.10.8
- added RLS to the newsupabase databases v47.10.9
- added add billboard song to library v47.11.0
- fixed refreshrandom seciton v47.11.1
- made global library findsongs section fullscreen. v47.11.2
- shifted styles of global library a bit v47.11.3
- stopped a few conflicts in naming v47.11.4
- added temporarily sample songs. v48.0.0
- added the copy and open in new tab buttons v48.1.0
- resolved some z index conflicts v48.1.1
- changed all the buttons that open youtube links to preview song. v48.2.0
- the random song recommendations in findsongs can now be clicked and open preview song. v48.3.0
- cleanup added for findsong v48.3.1
- lyric maker model update. v49.0.0
- fixed lyric maker cleanup and initialization bugs v49.0.1
- removed load video button and made it do so automatically v49.1.0
- made redo and skip line functionality v49.2.0
- made redo seek the music as well v49.3.0
- css redone to make more compact and to make save space. v49.4.0
- moved lyric timestamp to next to the buttons to save space v49.5.0
- removed margins v49.6.0
- improved aesthetics of the youtube video v49.7.0
- added the timeline markers to adjust them individually v49.8.0
- added triangles and lines and the first few words of a lyrics v49.9.0
- seperated them into different columns to prevent overlapping and confusion v49.10.0
- dragging the line or the lyrics could now move it. v49.11.0
- added progress bar inside it under the arrows. and it changes in real time v49.12.0
- progress bar now can be seeked. v49.13.0
- emergency bug fixes v49.13.1
- put progress cards into a scrollable container v49.14.0
- fixed a few styling issues with the expanded playlist mode v49.14.1
- fixed the buggy preview of autofill in libary modification v49.15.0
- made sure the preview gets killed when library modification is closed. v49.15.1
- added cleanup to ghost preview v49.15.2
- added support for custom themes v49.15.3
- saved api usage for billboard updater v49.15.4
- fixed the timestamp issues v49.15.5
- fixed a bug in relation to timezones v49.15.6
- resolved some naming overlaps v49.15.7
- pressing enter will now display results inside the website for more comfortability v50.0.0
- added thumbnails v50.1.0
- added cards for the youtube api results v50.2.0
- added time ago v50.3.0
- added views v50.4.0
- shows only top 5 results v50.5.0
- added betterlogic to rank based on keywords like official and viewcount v50.6.0
- added add button to autofill v50.7.0
- changed styles of recently played v50.8.0
- added the website demo images v50.9.0
- added more youtube api keys. v50.9.1
- put the api keys into the env files. v50.10.0
- added the sample images. v50.11.0
- fixing bugs, bugs not fixed v50.10.1
- made help.html v50.11.0
- added all of the infrastructure required for collaberators. v51.0.0
- made the youtube video use tiny 144p to minimize bandwidth v51.0.1
- fixed some bugs v51.0.2
- fixed load bug when the fonts will have thousands of console warnings v51.0.3
- finally added csp headers v51.0.4
- moved the font awsome locally. v51.1.0
- fixed the button in the import transcript finally. v51.1.1
- redid supabase editor page, less cluttered v52.0.0
- Playlists now collapsed by default with expandable/collapsible accordion functionality v52.1.0
- Added arrow icon that rotates when expanded v52.2.0
- reduced card spacing margins 52.3.0
- put every single playlist into a scrollable container to clear clutter. v52.4.0
- playlist stack vertically only now and strech full length. v52.5.0
- added edit button to change playlist names v52.6.0
- all playlists would display editable textboxes. v52.7.0
- song cards could have a layout of name and youtube url on toprow and author on bottom row. v52.8.0
- pressing enter on last song car will create new empty song card in that playlist v52.9.0
- added individual song card delete button v52.10.0
- focuses to new card after pressing enter v52.10.1
- save changes button added, all fields must be filled before saving v52.11.0
- shows errors for missing fields or invalid urls v52.12.0
- autofill youtube url button searches youtube api for all empty url fields based on name and picks most appropriate choice. v52.13.0
- autofill authors, will take the youtube video name and extract the channel name or author. v52.14.0
- show progress messages for autofill. v52.15.0
- changed vercel.app settings so it doesnt deploy every single time changes occur outside of public. made public root dir v52.15.1
- Shutdown function added for windows for discord rpc. Windows required and admin required. So you can listen to music while drifting off to sleep with your laptop. v53.0.0
- Made rpc show listening, v53.1.0
- fixed the youtube api broken issues. v53.2.0
- improved billboard updater v53.3.0
- to save dom updates, the pagetitle will remove the music- prefix so whole song name could be shown. if its 5 characters above limit, it will be cut off, but if really too long, the title will animate and scroll. v53.4.0
- Fixed csp headers to prevent excessive logs and improve performance. v53.5.0
- added 12 more youtube api keys so demand will not run out v53.6.0
- in autofill channel name, "topic" is removed v53.7.0
- added a smooth migration such that the playlists songs now have an author field. v54.0.0
- fixed a small bug in the extract url where 11 letter searches will accidentally be detected as a youtube url. it will be fixed by checking if it has symbols and numbers as well. v54.0.1
- Made the library search bar unfocus after 60 seconds of inactivity. v54.1.0
- made it efficient. v54.2.0
- Made it such that keypress enter in playlist search field will play top result. v54.3.0
- merged repositories. merged the sing kareoke repository with this v55.0.0
- we can now share kareokes. v55.1.0
- encoding compresses song lyrics and data into a url. v55.2.0
- made encoder.js v55.3.0
- fixed some bugs v55.3.1
- now have a dedicated karaoke player v55.4.0
- updated vercel.json to recognize this path. v55.5.0
- kareoke page now follows the themes from the original website v55.6.0
- updated styles. v55.6.1
- move expand full screen button lyric to top right above the lyrics v55.7.0
- added share button to compress and copy the share link into files. v55.8.0
- made buttons translucent and smaller. same z index as the lyrics v55.8.1
- added the optional stop centering lyrics option in karaoke player. v55.9.0
- added the button to stop centering lyrics in the main website as well next to the two buttons. v55.10.0
- added new share song path. /song/id v56.0.0
- you can now share songs and save to library and preview using song.html. song preview website opens if you visit /song/id v56.1.0
- made it follow theme as well v56.2.0
- made a server function to follow the twitter tags such that the twitter tag is dynamically generated and is different for every /song/id so preview looks good. v56.3.0
- fixed slight bugs in the server function v56.3.1
- modify library tab is less cluttered, with 2 tabs. v56.4.0
- Added saving past few themes so users can choose between different theme sets. v57.0.0
- Users can name their themesets. v57.1.0
- added some missing styles. v57.2.0
- modify library btn and global library button are now no longer hardcoded in styles. v57.3.0
- the Volume is now saved in indexed.db v57.4.0
- Looping status saved in indexed.db v57.5.0
- when removing the song from the local playlist, it will stop playing the song AND it will remove the song in the sidebar immediately v57.6.0
- Added compact library view that replaces the full song list on load v58.0.0
- only renders when searching or expanding v58.1.0
- Added compact library view — favorites and discovery cards replace the full song list on the home screen, reducing clutter v58.2.0
- Favorites card shows starred songs as a responsive thumbnail row that fills available screen width automatically v58.3.0
- Hovering a favorite thumbnail reveals the song name and clicking play v58.4.0
- right-clicking adds to queue v58.5.0
- Favorites panel shows song count with Play and Show All buttons v58.6.0
- Discovery card shows a random selection of songs from your library limited to  2-row grid  v58.7.0
- reshuffling button v58.8.0
- Both cards expand to show the full list when clicking "All", and collapse back with "Less" v58.9.0
- fixed some ui changes v58.9.1
- fixed issue, where the arrow button doesnt change from up to down v58.9.2
- Full song list only loads when searching or explicitly expanding thus significantly faster initial load v58.10.1
- Right-clicking any thumbnail in either card adds the song to the queue v58.11.0
- various optimization changes v58.12.0
- allowed for a bit of leeway for the thumbnails, allow up to 10 px of thumbnail to be overlayed by right section v58.13.0
- displays number of favorite songs v58.14.0
- new play fav button in library that will play the playlist for favorites. v58.15.0
- lazyloading thumbnail  and other performance improvements. v58.15.1
- ui improvements. v58.16.0
- revamped discord rp system v59.0.0
- no longer bugged refresh button now works v59.1.0
- RPC code updated so it would not break if it opens before discord is opened, works flawlessly now v59.2.0
- new discord rpc model v59.3.0
- new ui to display more information on connection v59.4.0
- fixed a few bugs v59.4.1
- fixed RPC python code such that it will detect if its connected v59.5.0
- added last sent timestamps v59.6.0
- added helpful subtitles such that its easier to understand what to do and what is going wrong v59.7.0
- added recommendations to download if don't have v59.8.0
- added the what's being sent tab and shown all details v59.9.0
- allowed custom changes to all fields v59.10.0
- added reset and send button v59.11.0
- added a little mockup of how it would look like in discord v59.12.0
- delegated send rpc for optimization changes v59.13.0
- changed ui such that it will be side by side on wide screens and ontop of each other on narrow screens v59.14.0
- added disable and close button for extra user friendly v59.15.0
- For extra friendly ui, if its disabled, pressing reload will enable it v59.16.0
- revamped discord button so there will be a coloured dot to indicate whether its active or not v59.17.0
- fixed some minor bugs v59.17.1
-  updated url to get python server v59.18.0
- improved loading speed by 100%. realized the ad scripts were loaded even when disabled causing sigificant lag. I apologize. v59.19.0
- improved loading speed by 100% again, realized docs.google.com scripts were running loading lots of useless fonts. v59.20.0
- remove dependency on external visitor counter, it now uses vercel database. improves page load speed by not relying on external javascript. v59.21.0
- improved css for the visitor counter and added font awsome icon. v59.22.0
- the dropdownlist in compact view now sorts by the usersetting. v59.23.0
- added song preview to the youtube search results. v59.24.0
- fixed bug where html encoded before it gets inserted into the innerHTML so it breaks '?/ etc v59.25.0
- youtube transcription api now supports different languages. (slightly bugged) v59.26.0
- fixed some styles in the settings. v59.26.1
- setting songs to display to 0, fully hides the section v59.27.0
- you can now reorder sections in additional details v59.28.0
- changed default display settings. v59.28.1
- resource optimized lyrics v59.28.2
- fixed a bug when bar doesn't seek visually, unless music is playing or played. v59.28.3
- fixed a bug such that the lyrics will change even if the time doesn't hit. v59.28.4
- fixed a bug such that the lyrics will now highlight instantly when seeked, instead of until the time reaches for next lyric. v59.28.5
- fixed bug when reset song key is hit, it will instantly show visually, rather than until the song is unpaused. v59.28.6
- now playing tab added v60.0.0
- the bottom control bar automatically hidden when nowplaying tab appears v60.0.1
- moved all elements to the now playing tab. from the control bar when now playing tab is active. v60.0.2
- added styles for now playing tab. v60.0.3
- moved it infront of library, and will not be shown by default v60.0.4
- added backup thumbnail as not all videos have maxresdefault v60.1.0
- added styles for the NP sliders v60.1.1
- fixed a bug where some songs thumbnails will not be able to load due to the lack of the maxresdefault. in the now playing section. v60.1.2
- added this check to discord rpc as well v60.2.0
- removed ai generator, will replace with a better musicbrainz.org api instead of gemini. v60.2.1
- fixed weird css in now playing section v60.2.2
- going onto the now playing tab no longer shows the now playing section in the additional details. v60.2.3
- clicking now playing section now opens the now playing tab. v60.3.0
- fixed tiny thumbnail cover images on the recently played and nowplaying sections v60.3.1
- made additional details not have fixed height, making it look a lot nicer. v60.3.2
- cleaned up css file by a few hundred lines of duplicate stuff v60.3.3
- Queue update, songs can now be queued and ordered better. v61.0.0
- queue can now be reordered v61.1.0
- songs can be looped x number of times v61.2.0
- infinite loop block added v61.3.0
- stop block added v61.4.0
- UI redone allows for wider and FA icons. v61.5.0
- added a search bar to quickly add songs within the queue itself v61.6.0
- changed core logic for stop play to just setting autoplay = false. v61.6.1
- fixed a bug where the nested .song property doesn't exist v61.6.2
- pressing enter would allow top song to be added instantly. v61.7.0
- fixed visual bug where queue will show songs up next despite autoplay being off v61.7.1
- fixed reordering lag bug. v61.7.2
- fixed a bug where looping forever block would cause the song after that to be looped forever. v61.7.3
- renamed loop forever block to loop previous song forever. v61.7.4
- fixed visual clutter, Next: Queue: Stop is very unsightly. removed queue: for these commands. v61.7.5
- added missing styles for qv2-repeat-btn v61.7.6
- fixed hardcoded styles buttons in lyrics tab v61.7.7
- fixed the awful hardcoded css for the top right settings buttons. v61.7.8
- added a new download button next to the discord button v61.8.0
- added download mp3. v62.0.0
- added download model. v62.1.0
- added search functionality in download. v62.2.0
- added bulk download v62.3.0
- added delegation to search v62.4.0
- maximum display 5 songs v62.4.1
- when enter is pressed it could select song and convert song already v62.4.2
- added download via url v62.5.0
- added download all button v62.6.0
- a song will be cancelled once it has been downloaded once to avoid duplicate downloads. v62.6.1
- added cancel button v62.7.0
- the download all button will turn into download the rest. v62.7.1
- added strikethrough effect v62.8.0
- changed styles of model so it wouldn't change size constantly v62.8.1
- optimized api polling to save on api count. v62.8.2
- limited max conversions at 1 time to 2. v62.8.3
- added another api key to rotate to increase monthly limit to 600 downloads. v62.9.0
- allowed searching for songs in cyrillic in latin. v62.10.0
- added current version.txt file in preperation for offline update. v62.11.0
- added caching to all files so they serve from the disk and save massive datacosts. v62.12.0
- fixed some rendering order bug. v62.12.1
- fixed some script execution order bug. v62.12.2
- fetches version number from the tiny current-version.txt instead of the huge changelog.md. v62.12.3
- offline playback v63.0.0
- fixed bug with volume for offline playback v63.0.1
- fixed bug with speed for offline playback v63.0.2
- various optimizations v63.0.3
- better error codes for offline playback issues v63.0.4
- improved modal for edit song details. v63.0.5
- fixed some style issues v63.0.6
- changed saveplaylist to put preventing rare crashes v63.0.7
- migration for loadsonglibrary. v63.0.8
- optimizations to song play. v63.0.9
- savequeue debounce added v63.1.0
- added hotkeys to seek forwards and backwards 5 seconds v63.2.0
- fixed restart song for offline playback. v63.2.1
- switched hotkey v63.2.2
- reworked the whole library v64.0.0
- removed settings to modify library for simplicity. v64.0.1
- all song buttons are hidden until song card is hovered over v64.0.2
- fixed annoying bug where updating a song will trigger the whole menu to collapse. v64.0.3
- added offline saved indicator. v64.1.0
- added seperated favorited indicator v64.2.0
- updating a song only saves that song instead of whole library v64.2.1
- style changes such that the indicators will disappear when buttons appear v64.2.2
- moved the indicator buttons to the right. v64.2.3
- removed large words of remove, play, edit and replaced them with fa-icons v64.2.4
-  either of the attributes, saved or favorited will be pushed to the right most of the song card if only one is present. v64.2.5
-  added service worker so website can be visited while offline. v65.0.0
-  fixed numerous offline induced bugs. v65.0.1
-  playing song youtube player doesn't require in the case of when offline playback is avaliable v65.0.2
-  fixed initializing error while offline v65.0.3
-  fixed infinite console log and network attempts v65.0.4
-  fixed some offline bugs v65.0.5
-  removed all dependency on placehold.it opting for svg offline, reducing third party count. v65.0.6
-  song library display now virtualized, saving memory resources v65.1.0
-  favorite button styles now consistent with rest v65.1.1
-  favorite button will now have a grey star to better indicate its location v65.2.0
-  you can now drag audio files onto song items to quickly add them to offline playback. v65.3.0
-  render size is dynamically calculated now. v65.4.0
-  buffed cleanup method to mop up previously missed. v65.4.1
-  added filter option for library v65.5.0
-  changed icon to fa filter instead v65.5.1
-  instead of clicking, hovering will appear and disappear the ui. v65.5.2
-  fixed filter modal from appearing when hovering over search bar. v65.5.3
-  straight up removed google analytics tags. v65.5.4
-  added shazam song recognition modal v66.0.0
-  fixed css spacing bugs between the fa search icon and fa download icons v66.0.1
-  added microphone input v66.1.0
-  edited microphone input to remove noise cancellation v66.1.1
-  added file upload to shazam v66.2.0
-  added share system audio. v66.3.0
-  added recording and trimming options v66.4.0
-  addeed playback to check your audio before sending it to identification. v66.4.1
-  added input gain option to make audio more clear. v66.5.0
-  limited length to conserve api requests v66.5.1
-  added song card as response and links to open in shazam, youtube music, youtube or spotify. v66.6.0
-  added a + button to directly add it to the song library will open search and search up song name in search bar v66.7.0
-  Optimized resources such that adding and deleting song will only save specific song instead of whole song library v66.7.1
-  added listening time tracking monthly and song statistics v67.0.0
-  fixed service worker bug v67.0.1
-  added some missing styles in settings v67.0.2
-  changed display structure of song history v67.0.3
-  edited styles for the top songs once more v67.0.4
-  added topic toggle button to make searching for topic videos easier. v67.1.0
-  revoked and regenerated all 20 api keys after investigation. v67.1.1
-  edited the youtube api key rotation logic for better reliability. v67.1.2
-  cracked down heavily on api security and abuse v67.1.3
-  fixed some song statistics bugs v67.1.4
-  added github workflow to autoupdate billboard v67.2.0
-  global library reworked v68.0.0
-  fixed share url for lyrics v68.0.1
-  allows for ctl + r without getting captured by keybinds v68.1.0
-  fixed now playing tab ui desync. v68.1.1
-  added genius api to automatically fetch lyrics. v68.2.0
-  new preview popup for the next.previous 3 songs when hovering over the next and previous buttons v68.3.0
-  fixed rebinding toggle web embed breaking it v68.3.1
-  fixed is playlist looping saved to localstorage bug. v68.3.2
-  removed duplicate css and optimized css v68.3.3
-  sped up initial page load (deferred scripts, lazy loaded karaoke share deps, dropped unused font preconnects) and cleaned up code formatting v68.3.4
-  added miniplayer v69.0.0
-  fixed missing keybind input styling v69.0.1
-  made miniplayer prev/next icons consistent with the rest of the player v69.0.2
-  fixed service worker so updates apply seamlessly without manually unregistering v69.0.3
-  leaving the tab no longer opens the miniplayer, only the hotkey toggles it now v69.0.4
-  fixed badly cropped miniplayer thumbnail and matched sidebar playlist thumbnails to the same crop v69.0.5
-  search bar unfocuses after pressing enter to play a song so hotkeys work immediately v69.0.6
-  fixed library view collapsing into a flattened list after adding a song via pasted YouTube URL v69.0.7
-  fixed genius lyrics auto-fetch failing (RapidAPI key rejected) by falling back to a free lyrics provider v69.0.8
-  fixed listening stats not counting plays from playlists since playlist songs don't carry the library id, now tracked by video id instead v69.0.9
-  standardized every modal and symbol onto one design system (ui-system.css): shared tokens, one modal shell (header / body / footer), one close button, one button and input set, consistent font awesome icons; removed all code comments v70.0.0
-  removed unused css (148 dead rules, 2 dead keyframes, 12 unused design tokens) from style.css and ui-system.css v70.0.1
-  added a regenerate button next to the youtube url in the edit song modal that re-searches the song and swaps in the right video from the results v70.1.0
-  increased the expanded song list height in the library tab by 50%, leaving the initial compact view height unchanged v70.1.1
-  fixed toggle switch knobs sliding outside the switch track v70.1.2
-  added glass mode: translucent panels, buttons and modals over a custom background image or gradient, with transparency, blur and vibrancy controls v71.0.0
-  made the tab pane and now playing tab fully transparent in glass mode v71.1.0
-  standardised glass surfaces so every card and panel shares the same tint, border and blur v71.1.1
-  stopped nested cards stacking their tints in glass mode, and turned the opacity slider into a transparency slider v71.1.2
-  documented the glass surface rules in ARCHITECTURE.md v71.1.3
-  fixed the ARCHITECTURE.md edit silently failing on mixed line endings v71.1.4
-  made glass cards as transparent as the tab bar and search field v71.1.5
-  gave the library and playlist search controls the same glass blur as the tab bar, and stopped opening settings from collapsing the compact library view v71.1.6
-  condensed the v72 changelog entries v71.1.7
-  listening timer no longer keeps ticking after you pause, which stops it inflating your listening stats and saves a wakeup every second; trimmed per-frame work in the visualizer v71.1.8
-  rebuilt the settings tab bar as a segmented control that stays on one row and scrolls sideways on narrow screens instead of stacking; gave selects a proper chevron, toggles a visible on state, compact rows for the colour pickers and toggle settings, and a settings dialog that no longer jumps height between tabs; fixed the miniplayer rendering with no background in glass mode and gave it the app glass treatment v71.2.0
-  rebuilt the music visualizer as a real spectrum analyser for local playback: it now reads the actual audio through a Web Audio analyser node instead of faking motion with random numbers, with log-spaced frequency bands and pink-noise tilt so the whole width responds. v72.0.0
-  Dropped the 50 animated DOM bars for a single downscaled canvas, capped it at 30fps, and made it stop the animation loop entirely when nothing is playing instead of burning frames forever, which cuts its idle CPU to zero. v72.0.1
-  YouTube playback keeps a synthetic animation since the iframe audio cannot be captured, but now runs on the same cheap canvas path. v72.1.0
-  Also fixed play/pause and tab switches stacking duplicate animation loops on top of each other v72.1.1
-  six visualizer designs to pick from in Settings > Additional, all driven by the real audio during local playback: Bars, Levels (segmented equalizer blocks), Wave (a true oscilloscope reading the waveform, with auto-gain so quiet tracks still fill the screen), Ribbon (a flowing aurora band that thickens with the music), Radial (a circular spectrum ring that breathes with the bass) and Glow (drifting stage lights that brighten with low, mid and high energy separately). Your choice is remembered. v72.2.0
-  Widened the analyser range and eased the treble tilt so loud tracks no longer peg every band at maximum. v72.2.1
-  Every design shares one canvas, one analyser and the same 30fps cap, and still stops the animation loop completely when nothing is playing v72.2.2
-  the visualizers were overpowering the page, so every design now draws at a third of its old size, and a new Magnitude slider sits under the design picker to take it back up or further down. v72.3.0
-  Default is 1.0x, the range is 0.2x to 4.0x, and 3.0x reproduces the old v73.0.0 size exactly. The setting is remembered v72.3.1
-  stopped wasting work while the tab is in the background: the visibility handler used to only log that it was pausing DOM updates without pausing anything, so it now genuinely drops the progress-bar interval and cancels the visualizer frame, and the lyrics highlighter, fullscreen lyrics and lyric-maker timeline no longer poll the YouTube player or touch the DOM while hidden. v72.3.2
-  The miniplayer keeps updating, since its picture-in-picture window stays on screen when the tab does not, but it now only writes to the DOM when the song, artwork or play state actually changed instead of rewriting all four every 500ms v72.4.0
-  the visualizers now show far more of a song: the band response was hard-clipped at full scale, so loud passages flattened into a solid block, and quiet ones sat too high to read as quiet. v72.5.0
-  Peaks can now overshoot past full scale on a soft knee while quiet bands drop much lower, widening the range from roughly 17x to 45x, with a faster fall so dips actually show. v72.6.0
-  Colours are pulled from your accent with a saturation boost and a bright crest through the middle of each shape, so every design reads as a vivid core fading out at the tips instead of one flat tone, and hue is preserved for any accent. v72.6.1
-  Every design reaches further, the Wave line is thicker with a stronger auto-gain, Glow burns brighter with the crest colour, and the Magnitude slider now goes up to 6.0x v72.7.0
-  youtube thumbnails now stay cached. youtube only lets the browser keep one for two hours, so every visit after that re-checked every tile in the grid one request at a time, and none of them worked offline. the service worker now keeps thumbnails in its own store that survives app updates, capped at 400 images, and folds the old img.youtube.com address into i.ytimg.com so a thumbnail is fetched once no matter which of the two names a song was saved with. also stopped shipping the supabase library to everyone on page load, since only Global library and the billboard charts need it and it is now fetched the first time you open them; stopped the first visit re-downloading script.js, style.css and the icon font a second time to fill the offline cache; preloaded the icon font so icons draw a round trip sooner; gave the library details and recently played lists lazy thumbnails; and the discord rich presence artwork check no longer downloads a full size thumbnail just to find out whether it exists v72.8.0
- clicking Autofill Name & Author in the Add Song modal now reveals an Undo button that restores whatever was typed in those fields beforehand; and adding a song straight from a library search result now strips a "- Topic" (and its bracket/pipe/colon variants) off the channel name before dropping it into the Author field, since auto-generated topic channels already carry the real artist name and didn't need a manual autofill click to clean up v72.9.0
- added a standalone /download page: a mobile-friendly search bar that looks up YouTube results and lets you tap one to convert and download it as MP3, reusing the same search and conversion endpoints as the in-app download modal v72.10.0
- gave the /download page the same "topic" search toggle as the library search bar (on by default, strikethrough when off), and switched its buttons over to the local Font Awesome icon set to match the rest of the app v72.10.1
- the /download page now only fetches 3 results per search to save YouTube API quota, with a "Show 3 more" button that pages through further results as many times as you tap it v72.11.0
- added a share button next to the regenerate button in the Edit Song modal that copies the song's /song/:id link to the clipboard, so it can be pasted straight into Discord and other chats for a rich preview v72.12.0
- fixed HTML entities leaking into song titles and artists throughout the app: YouTube titles are now decoded on the way in (add-song autofill, URL paste, search results, download queue, Genius lyrics), existing library, playlist and recently-played entries are repaired on startup, and the Billboard and global-library cards escape names properly instead of hand-rolling quote replacement v72.12.1
- repo tooling only, no app changes: added scripts/codemap.js (generates CODEMAP.md, an index of all 567 AdvancedMusicPlayer methods by topic plus every element alias and dialog id), scripts/audit-css.js (reports unused selectors and orphan keyframes instead of rebuilding the audit by hand each time) and scripts/dev-server.js (serves public/ locally), rewrote CLAUDE.md around them, removed four dead file references from ARCHITECTURE.md, and added a .claude permission allowlist for the read-only verification commands v72.12.2
- fixed the library filter panel being unreachable in glass mode: the glass blur on the search box put the panel underneath the song list, so it closed as soon as the mouse moved onto it v72.12.3
- library search now matches Russian songs across many Latin spellings: both the query and song titles/artists are reduced to a shared phonetic key, so eto finds Это, yolka/elka/jolka find Ёлка, tsoi/tsoy find Цой, khorosho/xorosho/horosho find Хорошо, and typing with the wrong Cyrillic letter (ето) still works; keys are cached per title so filtering stays cheap v72.12.4
- added a Language filter to the library filter panel: it guesses each song's language offline from the characters in its title (and the artist as a fallback), so Cyrillic, Korean, Japanese, Chinese, Arabic and other scripts are told apart, Cyrillic is split into RU/UK/BE/KK/SR, and Latin titles are sorted by their accented letters and common words; the dropdown lists only the languages in your library with a song count each, results are cached in memory so nothing is stored or fetched, and the search key cache no longer resets on libraries over 2,500 songs v72.13.0
- fixed glass mode on the library filter panel: the search box's own blur stopped the panel from blurring the song list behind it, so text showed through sharp; the search box blur now sits on a separate layer, the panel is properly frosted again and the search box looks the same v72.13.1
- restored the exact look of the search songs bar in glass mode, which the previous fix had made slightly more saturated, and switched all text in the library filter panel (labels, Yes/Any/No, language codes and counts) to the primary text colour; the search input also drops a redundant blur layer v72.13.2
- library search now also finds Korean, Japanese and Greek songs typed in Latin letters, the same way it already did for Russian: saranghae finds 사랑해, arigato or arigatou finds ありがとう, kataomoi finds カタオモイ, agapi mou finds Αγάπη μου; spaces are ignored when matching so bom nal still finds 봄날, and libraries with only English titles skip the extra work entirely v72.14.0
- added a Disguise button (mask icon) between the theme and statistics icons: it opens a Disguise window with Tab disguise on the left, 25 crisp built-in favicons with matching tab titles (Google Docs, Slides, Sheets, Drive, Gmail, Classroom, Google, SLS, Desmos, Wikipedia, Khan Academy, Quizlet, Canvas, ChatGPT, Gemini, DeepSeek, Copilot, Word, Outlook, Teams, Notion, Instagram, WhatsApp, Reddit, New Tab) that are remembered across reloads and no longer reset when the theme changes, and Page disguise on the right, which covers the player with one of 13 study sites or any URL you paste; embedded sites can no longer pop up "leave site?" prompts, the embed is fully unloaded when you press Esc or the corner x, and the old B (cycle favicon) and N (web embed) hotkeys are removed v72.15.0
- updated the disguise favicons to the current live versions of each site: the 2025 gradient Google G, Google's 2026 Docs, Sheets, Slides, Drive and Gmail icons, the four-colour Gemini sparkle, the refreshed Microsoft 365 Word, Outlook, Teams and Copilot icons, ChatGPT's current knot (which turns white on dark-mode systems like the real one), the boxed Notion N, Reddit's speech-bubble Snoo and WhatsApp's outlined bubble v72.15.1
- glass mode now keeps text readable over any background: when a background image or gradient (or album art behind a popup) would wash out the text, the text first shifts toward pure white or black (secondary text only halfway, so it still looks secondary), and the glass becomes only as opaque as needed to reach the WCAG 4.5:1 contrast standard; it is worked out once each time the theme, background or glass settings change, never per frame, and the default backgrounds look the same as before v72.16.0
- removed the fullscreen lyrics view and its Expand Lyrics button; the compact lyrics tab (auto-center, karaoke share link, live line highlighting) works exactly as before, and the karaoke share page keeps its own fullscreen mode v72.16.1
- added fullscreen lyrics: the expand button in the lyrics tab opens a style picker, and the chosen style takes over the screen, hiding everything except the bottom player bar and the visualizer; five styles: Verse (music-video lines that roll upward and fade), Cards (a "Now singing" reading area at the top with the upcoming lines queued below it, creeping up in time with the song and snapping in as each line starts while the finished card is pushed out the top), Mirror (lyric-video style with the cover in the middle and each line rising in word by word, alternating left and right), Spotlight (one big line that fills in word by word as it is sung, even when it wraps) and Flow (the whole song scrolls with the current line centred, also works for lyrics without timestamps); the cover, song name and artist sit on the left in every style except Mirror, everything matches glass mode, light and dark themes and phone screens, follows song changes, remembers your last style and closes with Esc v73.0.0
- fullscreen lyrics: replaced Spotlight with a Lyric Video style that shows three lines and, once the bottom line is being sung, fades out the top line and swaps in the next lyric; Cards no longer shows the "Now singing" label, sits closer together, each upcoming card reaches the spot under the current one exactly when its line starts and moves straight up, and quick rap passages use smaller cards; the song title now has more room than the cover width v73.0.1
- fullscreen lyrics Cards: now a conveyor with two lines queued under the current one; when the next line starts the whole stack moves up at a steady speed, the finished card is pushed out the top at that same speed and fades, and a new card fades in at the bottom v73.1.0
- fullscreen lyrics Cards: cards are now all the same size and rise from the bottom of the screen at a steady speed so each one lands in the reading spot exactly when its line starts, showing you the timing; the arriving card pushes the finished one out the top at the same speed, the speed is set from the song so only one or two cards are on their way up at once, and the lyric timing no longer jumps ahead or stalls when you press play v73.2.0
Listening Statistics has been redesigned: a clear Last 30 days / All time switch, summary tiles for time listened, plays, songs and top artist, a highlighted most-played song and a tidy ranked top 10 with play bars that fits phones, tablets and desktops, plus a searchable full list; replaying a YouTube song on repeat now counts every play, even while the tab is in the background v74.0.0
Tap any song in Listening Statistics to open its play history: plays in the last 30 days and all time, its best day and when you last played it, plus a bar graph of plays per day or per month with hover details and a table view; daily play history is now kept beyond 30 days so the all-time graph grows over time, and tabs inside dialogs no longer pick up the generic button outline v74.1.0
Library search now shows cover art: when only a few songs match, each result becomes a large card with big cover art; with a few more, a small cover sits beside each song without making the row any taller; with many matches the list stays text-only to stay fast v74.2.0
Fixed small cover art in library search turning huge after deleting letters from the search, once the covers had loaded v74.2.1
Library search covers are now a fixed size, so they can never blow up while typing or deleting, in any browser; songs with a cover show their title and artist on one line, ending in "..." if too long, so every row stays the same height, and big result cards cap long titles at two lines v74.2.2
The speed button on the Now Playing tab now shows your actual playback speed instead of resetting to 1x v74.3.0
The Lyrics tab now switches to the new song whenever the song changes, keeps highlighting after pause and resume, and several dialogs no longer leak keyboard listeners or timers when reopened v74.3.1
Removed leftover code comments from the API functions and standalone pages v74.3.2
Moved the outdated scriptforcoding.js out of the website into an archive folder, so it is no longer downloadable v74.3.3
Added an Album Art Background option for glass mode in Settings, which fills the background with a soft, blurred version of the current song's cover that crossfades between songs and gently drifts while music plays v74.4.0
Added Art blur and Art vibrancy sliders to the Album Art Background setting, so you can tune how soft and how colourful the cover background looks v74.5.0
Added a Visualizer Colour setting to the Theme tab with Primary, Custom and Auto modes, where Auto picks a colour from the album art or background and keeps it visible, and made the album art background and visualizer much lighter on the GPU v74.6.0
Cut GPU work while music plays: the album art drift now updates five times a second instead of every screen refresh, halving the cost of glass mode with album art, and the visualizer runs at a steady 30fps on high refresh rate screens v74.6.1
Background tabs and paused music now use less power: synced lyrics stop polling while the tab is hidden, and the visualizer audio engine sleeps after 5 seconds of paused local playback v74.6.2
Long song names now show in full in the browser tab with just the "Music - " prefix dropped, instead of being cut off or scrolling, and the player does less work in the background: local files skip progress updates while the tab is hidden and search, chart and recommendation thumbnails load only when scrolled into view v74.7.0
Auto visualizer colour now actually follows the album cover: it keeps the cover's hue and only adjusts brightness to stay visible, instead of fading almost every song to plain white or black v74.8.0
Recently Listened To now matches the other dialogs: wider, card rows with an accent border on hover and an always-visible remove button instead of the sliding rows and popping x, and the setting stacks neatly on phones. v74.9.0
Every dialog is now at least 480px wide, and dialogs built in code finally get their intended width, so Songs with Lyrics, Disguise and Play history are no longer squeezed to 560px v74.10.0
The Favourites strip in the Library now scrolls left and right with the mouse wheel, trackpad or swipe, with no visible scrollbar, loading more favourites only as you reach the end, and the All list now shows each song's cover on the left like short search results v74.11.0
Stopped accidental back and forward navigation: trackpad swipe gestures, mouse side buttons and Alt+Left/Right no longer leave the player, and if you try to leave while music is playing the browser asks first v74.11.1
Added an Introduction page and a Tutorial that goes through every feature with screenshots, including all the hidden right-clicks, long-presses and keys, plus a guide mode (Alt + Shift + G) that tours the player or explains whatever you point at, and only downloads when you open it v75.0.0
The Tutorial and Introduction now cover every feature, including the sleep timer, all five fullscreen lyric styles, the karaoke page, the Lyrics Maker timeline, the full Billboard chart, artist pages, song share pages and the visualizer designs, with fresh screenshots that use official audio uploads and a glass mode example at high transparency; shortcuts are now presented as tips, in the docs and in guide mode v75.0.1
Listening no longer leaves any YouTube or doubleclick.net cookies: every player now uses YouTube's privacy-enhanced mode, the YouTube player script is served from SweetEscape itself, and the site opts out of browser ad-interest tracking; also added an llms.txt summary and structured data so search engines and AI assistants can describe the site accurately v75.0.2
Repo tooling only: the tutorial screenshot script no longer counts its page loads as site visits v75.0.3
Guide mode's Point and ask no longer blocks the player: clicks and shortcuts work as normal while it explains whatever you hover over, its card stays still long enough to reach, and on touchscreens the first tap explains a control and the second uses it v75.0.4
Redesigned the From your library shelf: covers now fill each row evenly with the song and artist underneath, a play button slides in on hover, only whole rows are shown so titles are never cut off, the song you're playing stays highlighted as it changes, and All is now Show all v75.1.0
From your library no longer hides song titles below the edge on shorter screens: when a row of covers doesn't fit it switches to compact tiles with the cover beside the title, and on windows under 760px tall the playlist covers shrink a little to make room v75.1.1
The page no longer scrolls down into an empty strip below the control bar, and From your library makes room for one more row of songs when it can: the Favourites and Playlists shelves slim down whenever that lets another row fit v75.1.2
From your library keeps the Favourites and Playlists shelves at full size again and finds its extra row another way: it now reaches down to just above the control bar, a row is added whenever it fits with a slim bottom margin, and compact tiles stay until two rows of covers fit, so far less empty space is left at the bottom v75.2.0
From your library no longer leaves an empty strip under its compact tiles: when a row almost fits the tiles get a few pixels smaller to make room for it, and otherwise they grow a little to fill the space v75.2.1
Added Mix Lab to the Global library: pick up to five songs from your library, or type a vibe like "rainy day", "90s R&B" or "songs like Daft Punk", and Make my mix finds up to 24 songs that aren't in your library yet, each labelled with the pick it came from. v76.0.0
Click a cover to preview the official topic track (each song is looked up on YouTube once and then shared through the Global library cache, so later previews don't use any search quota), + opens Add Song with the name, artist and link filled in, New picks deals a fresh set and the x hides a song you don't want. v76.1.0
The rest of the player is now hidden while the Global library is open, so glass mode no longer shows the library through it. v76.1.1
Song previews now pause whatever was playing and carry on afterwards, show the song's name with an Add to library button, and in glass mode with album-art backgrounds the background follows the song you're previewing v76.2.0
Mix Lab mixes now play straight through like a playlist: the round Play button plays the whole mix in the player, Shuffle plays it in random order, and clicking a song plays the mix from there, with next, previous, autoplay, the playlist side panel and the miniplayer working as they do for any playlist. v76.3.0
Each song's official topic track is looked up just before it plays (the next one in advance, so there's no gap) and more songs are added as the mix nears its end, so it keeps going. v76.4.0
Mix Lab also has a cleaner layout: the mix shows as a playlist with a cover collage, a title, its song count and length, and a numbered track list with each song's artist, the pick it came from and its length, with the playing song marked; picks are now songs from your library or a mood, genre or artist v76.5.0
The control bar now stays at the bottom while the Global library is open, so you can pause, skip and change speed without leaving it, and its playlist button opens the side panel over the Global library. v76.6.0
The Global library also opens straight away instead of waiting for its database connection, starts connecting as soon as you point at its button, and no longer reloads the Billboard top three and random picks every time it opens (Refresh deals new picks without a network request). v76.6.1
Mix Lab stays fast with long mixes, loads smaller covers in its song list, and cancels its catalog requests when you start a new mix v76.7.0
Mix Lab can now keep a whole mix: Import as playlist adds every song in it to your library and saves them as a new playlist named after the mix, in the same order, with a live count while it works. v76.8.0
Songs you already have are reused instead of added twice, songs that can't be found on YouTube are left out and counted, and importing another mix with the same name saves it as "Mix 2" v76.9.0
Behind-the-scenes speed and reliability work: repeat YouTube searches, lyrics lookups and music-catalog requests are now answered from the site's cache instead of using up API quota (the same search now always shares one cached answer, and a key that has run out of quota is skipped for the rest of the session). v76.9.1
The queue no longer leaks memory each time it is opened, and dragging a song in the queue can no longer move it more than once after the queue has been edited. v76.9.2
The database library is pinned to an exact version so it is cached for a year, the player connects to YouTube ahead of time, and routine messages no longer fill the browser console v76.9.3
Song recognition, MP3 downloads and lyrics lookups now switch to the backup API key straight away once the first one runs out for the month, instead of trying the used-up key first on every request (recognition no longer uploads your clip twice). v76.10.0
A key that is used up or rejected is set aside for an hour and then tried again, a song with no lyrics no longer spends the backup key on a second identical lookup, and the "quota exhausted" message now only appears when both keys really are out v76.10.1
Auto-Fetch Lyrics in the Lyrics Maker now gets its words from Musixmatch instead of the old Genius service, which had stopped working. v76.10.2
It understands raw YouTube titles like "Artist - Song (Official Video)" and channel names like "ArtistVEVO" or "Artist - Topic", picks the original recording over remixes and covers, skips songs whose lyrics Musixmatch can't show, and still falls back to lyrics.ovh if nothing is found. The tutorial and introduction pages now say Musixmatch too v76.11.0
The download window's Search library tab now lists every song in your library from A to Z, so you can scroll through all of them instead of seeing only five matches, and its search understands Russian, Korean, Japanese and Greek songs typed in Latin letters just like the library search, with exact matches listed first. v76.12.0
Songs you have already downloaded (or linked to a file on your device) are marked Downloaded, with the date, in the list, on the current song and in the queue, and the list shows how many of your songs you have downloaded. v76.12.1
The list stays fast with thousands of songs, Escape clears the search instead of closing the window, pressing Enter to finish typing in Japanese, Korean or Chinese no longer adds a song by mistake, and a song removed from the queue is no longer retried in the background v76.13.0
The download window's icons now match the library cards: songs you have downloaded show the same green download arrow the library uses (hover it for the date), and the add, download, retry and remove buttons are the same plain icons that turn green (or red for remove) on hover. v76.14.0
In the queue, the downloaded arrow sits next to the song's status so it is no longer confused with the download button v76.14.1
The Playlists tab has been redesigned to match the library. Playlists are cover tiles now (Favorites first, the one that's playing outlined) that play when you click them, with edit and delete buttons that appear on hover, instead of a Play button on every row and a separate Edit mode. v77.0.0
Deleting a playlist asks you to confirm first and leaves its songs in your library, New playlist asks for a name and opens the editor straight away, an empty playlist opens in the editor instead of showing an error, and you can drag tiles to reorder them (the library shelf follows). v77.1.0
Searching shows playlists by name, then playlists that contain a matching song or artist, then matching artists. v77.1.1
The new From artist button turns every song by one artist in your library into a playlist named after them, counting featured credits and VEVO or Topic channels, and later offers to add any of their songs you've saved since v77.2.0
Starting a playlist now turns off the repeat-this-song loop, so the playlist plays through instead of repeating its first song v77.3.0
The playlist editor has been rebuilt as a wider, two-panel window. Rename a playlist in a Name box at the top instead of clicking its title, see the songs on the left with covers, drag handles and hover buttons to play from a song or remove it, and add songs from your library on the right (search by song or artist like the library, or press Enter to add the top match; songs already in the playlist show a tick). v77.3.1
Shuffle and Reverse sit above the list, a Remove duplicates bar appears only when a song is listed twice, and allowing the same song twice is now a switch that starts off. v77.4.0
Everything saves as you go, and editing Favorites stars or unstars the songs so it stays in step with your stars. The odd grey bar and stacked green and red buttons are gone v77.4.1
Every search for your own songs now works like the library search. The queue, the playlist side panel and listening statistics now also match artists and understand Russian, Korean, Japanese and Greek songs typed in Latin letters (gruppa krovi finds Группа крови, bomnal finds 봄날), the side panel searches artists as well as titles, and the queue and playlist editor list the closest matches first: titles that start with what you typed, then titles that contain it, then artists v77.5.0
Add any song to a playlist from anywhere: hover a song in the library and click +, or press + in the Now Playing tab, to open a menu of your playlists with ticks on the ones it is already in. Click to add or remove it, or start a new playlist with it. Deleting a playlist now offers Undo for a few seconds. v77.6.0
The playlist editor gains Sort (by title or artist), Duplicate, and Copy as text, and playlists made with From artist offer to add newer songs by that artist. v77.7.0
The editor is also much faster: adding or removing a song takes a few milliseconds instead of a fifth of a second, a 2,000-song playlist opens instantly instead of after half a second, and only the playlist you changed is saved. v77.7.1
Reordering, sorting or shuffling the playlist that is playing now carries on from the same song, the Favorites tile updates as soon as you star a song, and dropdowns in dialogs show their arrow again v77.8.0
The playlist side panel can now sit on either side of the screen in both of its modes: a new swap button moves the floating overlay or the expanded panel between left and right, and each mode remembers its own side. v77.9.0
The panel has been restyled as a floating card that stops above the control bar instead of running underneath it, shows the artist under every song, highlights the playing song with a soft tint instead of a solid block, keeps the expanded panel's play and skip buttons out of the way until you hover a song, and has search in both modes. v77.9.1
It follows light, dark, custom and glass themes properly because its sizes and colours now come from the design tokens instead of fixed values. v77.9.2
The expanded panel keeps the page centred in the space left beside it, and the round buttons at the bottom left get their own lane instead of covering songs. v77.9.3
A search in the panel now survives skipping a song, and the Library and Playlists toolbars shrink their buttons to icons when space is tight instead of cutting them off v77.10.0
Added a Backup Code to export and re-import your whole library, playlists and settings as one compressed code, and a Share Link for individual playlists (/playlist/...) that lets anyone add it to their own library in one click v77.11.0
Shared playlist links now show every song before you add them, and the Export Songs dropdown finally gets the blurred glass look in Glass mode instead of a flat solid panel v77.12.0
Fixed the Export Songs dropdown rendering behind the library modification modal it opens from, so hovering Export Songs there now actually shows a usable menu v77.12.1
Fixed the playlist sidebar in glass mode: the overlay panel (floating over the page) is now more transparent with heavier blur so it no longer turns into an unreadable block when it sits above other text, while the expanded panel (which pushes content aside) keeps its original glass look v77.12.2
Rewrote the Discord desktop app as SweetEscape RPC 2.0: progress bar and paused status on Discord, reconnects by itself when Discord restarts, only accepts sweetescape.vercel.app, and a new Open app button starts it from the browser; the Windows build now comes from a public GitHub workflow with checksums and a signed build record v78.0.0
SweetEscape RPC 2.1: a tray setting to hide the SweetEscape icon and button from your Discord status, the site now opens the desktop app by itself on your first click when it has been quit (with a switch to turn that off), and Remove from this PC no longer gets stuck and now also clears the app's settings and log so reinstalling starts fresh v78.1.0
SweetEscape RPC download is less than half the size (17.8 MB to 8.3 MB) and the app now uses no CPU at all until a SweetEscape tab connects; also hardened the release build so the step that runs build tools can no longer publish releases, and the Discord preview no longer inserts a custom thumbnail URL as HTML v78.2.0
Your Discord status no longer shows the song title twice: the extra line under the artist is gone (SweetEscape RPC 2.1.1) v78.2.1
Listening statistics has a plainer look: no icons, no accent-coloured text, the totals sit in one strip and the top 10 is a single ranked list v78.2.2
SweetEscape RPC 2.2 keeps compressed backups of your whole library on your PC (library, playlists, themes, settings, listening stats and player preferences), weekly by default, with a Library backups tray menu to back up now, pick a schedule and how many to keep, and restore any backup; after a restore the site offers to relink offline songs from your music folder, and the site's own Export backup now covers all of the same data v78.3.0
The desktop app now only opens when you click Open app in the Discord dialog: removed the automatic launch and its Open the app automatically switch v78.3.1
Fixed Open app doing nothing on the live site: the site's security policy blocked the sweetescape-rpc link before the browser could ask to open the desktop app v78.3.2
Import YouTube playlists: paste a playlist link anywhere (or use From YouTube on the Playlists tab) to see every song ticked, untick or rename any, and add them to your library with a matching playlist; songs you already have are never added twice, repeats are merged, unplayable videos are flagged, importing the same playlist again only adds its new songs, and Undo takes it all back v79.0.0
Videos that can only be played on YouTube are now called out everywhere: the playlist importer marks them Won't play here and leaves them unticked, pasting one into Add Song shows a warning under the link and asks before adding it, and YouTube search no longer suggests them v79.1.0
Battery saver: a new battery button in the top bar turns off the effects that drain a laptop battery while playback keeps working, and turning it off brings everything back exactly as it was; Settings, Additional has a Normal to Extreme slider, eight options you can tick yourself and an estimated battery saving next to each v80.0.0
Removed the requests for low video quality, which YouTube has ignored for years; the player now just picks its own quality for the hidden video, as it already did v80.0.1
SweetEscape Lite at /lite: a stripped-down player for the songs saved on your device, with search, playlists and lyrics only when you open the Lyrics tab; it looks like the full player, uses far less battery, and opens without internet once you have visited the site v81.0.0
The introduction and tutorial now cover the battery saver and SweetEscape Lite, with screenshots of both v81.1.0
The battery saver button now turns into a leaf while it is on, instead of filling with the accent colour v81.2.0
The visualizer now sleeps between its frames instead of waking on every screen refresh, which saves the most on 120 Hz and 144 Hz screens and when battery saver lowers it to 12 frames a second v81.3.0
Media keys now work: play, pause, next and previous on the keyboard, headphones or the Windows media overlay control the player, which also shows the song name, artist and cover there; with a disguise on it shows only the disguise title v81.4.0
SweetEscape can be installed as an app: Install in Settings, Additional (Chrome and Edge) gives it its own window and an icon in the taskbar and Start menu, right-clicking the icon opens SweetEscape Lite, and it keeps the same library v81.5.0
Cleanup: removed files and code nothing used anymore (the old help page and its 5.5 MB of screenshots, the old song page, an unused theme list, a stale copy of the settings code, an unused Gemini API endpoint, 48 CSS selectors for elements that no longer exist and leftover player state), so the site downloads and parses less v81.5.1
Your library is safer: SweetEscape now asks the browser to keep its saved songs, playlists and settings instead of clearing them when the disk runs low (Chrome and Edge decide on their own, more readily once it is installed or used often; Firefox asks you once) v81.6.0
Glass mode: the playlist panel now blurs whatever is behind it much more strongly (even with the blur slider turned all the way down), so its song list stays readable over busy pages, and its buttons are a little larger and use the same expand and loop icons as the rest of the app v81.7.0
Playlist panel: song artwork is now a clean rounded square instead of a wide frame with coloured bars down both sides, which also leaves more room for song titles v81.8.0
Lyrics Maker works offline: it plays the song's offline file when it has one, can time lyrics against any audio file you pick (and link it to the song), opens .txt and .lrc lyrics files, and starts with the song's saved lyrics ready to re-time v81.9.0
Settings opens as a grid of tiles, one per section, and the crowded Theme and Additional tabs are split into Theme, Background & glass, Visualizer, Library, Privacy & stats and App. v82.0.0
New Metered connection section saves mobile data (smaller artwork, updates on Wi-Fi, YouTube loaded on first play, no new images, or offline songs only) and has a Cache everything button. App updates now download only the files that changed v83.0.0
Offline songs only now really stops YouTube: play, the space bar, Find Songs previews, Lyrics Maker and the embed check no longer stream, turning it on pauses a YouTube song that is playing, and moving Strength or ticking an option switches Save Mobile Data on v83.0.1
Offline songs play reliably again with Offline songs only on: a song whose file needs your permission after a reload now waits for you to press play instead of being skipped along with every song after it, and artwork that cannot load offline shows a saved size or a blank tile instead of a broken image v83.1.0
New Offline playback section in Settings: choose your music folder and every audio file in it is linked to its song by the YouTube video ID in the file name, or else its YouTube title or the song name, which repairs links that stopped working; it lists which songs have a file and which do not, links new files each time SweetEscape opens, and relinks a song from the folder when its file stops opening v84.0.0
Linking a music folder now opens its own window: your audio files on one side and your library on the other, with the matching options and live progress on top, pairs appearing as they are found, pairing and unpairing by hand, and nothing saved until you press Save. v84.1.0
You can also forget the folder, and the settings tiles use plain icons v84.2.0
Linking a music folder: Save now works at any time (it could stay greyed out while YouTube titles were looked up), plus Unpair all, Match again and Check for new files, a clearer window that only offers songs to choose once you select a file, and a check for new files when SweetEscape opens or you come back to it v84.3.0
Linking a music folder is now one simple list: files that did not match come first with Choose song and suggestions, every match below is ticked and can be unticked or changed, and matching options sit at the bottom. v84.4.0
The Leave site question when closing during playback can be turned off in Settings, App, and dialog title icons use the text colour v84.5.0
Every window now closes with Esc, the same way: settings, the Discord window, library and import windows, the timer, changelog, lyrics and stats, every menu and the queue all close on Esc. v84.6.0
Only the window on top closes, so a window opened over Settings closes and leaves Settings open, and Esc in a search box with text clears it first. v84.6.1
The key is a new Close Window shortcut in Settings, Keyboard shortcuts (Esc by default), which can be changed or turned off v84.6.2
Keyboard shortcuts are far more flexible: any action can have as many shortcuts as you like, and a shortcut can be a single key, a combination such as Ctrl + Shift + M, or a sequence such as G then T or a double tap. v85.0.0
New Set volume to actions put 0, 9, 8 and 7 on 100%, 90%, 80% and 70%, and you can add your own Set volume to, Set speed to, Skip by, Jump to and Open a tab actions with any value. v85.1.0
New actions for mute, faster, slower, loop the playlist, autoplay, shuffle the queue, favourite the playing song, fullscreen lyrics, search, settings and shortcuts. v85.2.0
The shortcuts page has search, per-action restore, asks before moving a key that is in use, and holding a key no longer flips toggles over and over. Esc also clears notifications straight away. Your existing keys carry over unchanged v85.2.1
When a library filter leaves nothing to show, a hint now asks you to check your filter settings. v85.2.2
SweetEscape RPC 2.2.1 updates the image library inside the desktop app to fix known security advisories; if you use the app, please download the new version. v85.2.3
Downloads can now be saved straight into a folder you choose: set Save to in the Download dialog (Chrome or Edge on a computer). It starts as your linked music folder if you have one, and each saved song is linked to its file at once so it plays offline with nothing to move. v85.3.0
Songs in your library have a download button next to Add to playlist, and the Download dialog shows first-time users how to save downloads where they play offline. Favouriting a song no longer hides its lyrics mark. v85.4.0
The Playlists row on the Library tab scrolls sideways with the mouse wheel, the same as Favourites. v85.5.0
Searching YouTube from the library search box shows a progress bar under the box while results load, and pressing Enter again during a search no longer sends it twice. v85.5.0
The download page takes YouTube links as well as searches: paste a video, Short, YouTube Music track or playlist link and it loads straight away. v85.5.0
Paste a YouTube video link anywhere on the page, with no text box selected, and a card offers to play it, add it to the queue, add it to your library or download it. v85.6.0
On Android, once SweetEscape is installed, Share in the YouTube app lists SweetEscape and opens the download page with that video or playlist ready to download. v85.7.0
Download a whole playlist at once: the playlist editor has a Download button that sends every song not saved yet to the Download dialog. Songs convert two at a time and start the moment a slot frees up. v85.8.0
Recent searches: click the empty library search box to see your last eight searches and pick one with the mouse or the arrow keys. Turn it off from the list itself or in Settings under Privacy, which also deletes them. v85.9.0
Playlist links from Share Link now show a proper preview when pasted into Discord, iMessage, WhatsApp, Slack or X: the playlist name, song count, first few artists and a cover. v85.10.0
The Favourites and Playlists rows fade at an edge when there is more to scroll to, and show arrow buttons on hover that scroll them a page at a time. v85.11.0
The Listening Statistics dialog has an icon in its title, like the other dialogs. v85.11.1
Identify Song uses a Shazam-style icon on its toolbar button and in its dialog title, in place of the generic search and wave icons. v85.11.2
New Toolbar section in Settings: hide or show each top bar button, drag them into any order, and open any of them from there. Discord and Listening Statistics can show only while they are on, which is the new default. v85.12.0
Download buttons in the library save straight to your Save to folder with a notification for each song, instead of opening the Downloads dialog every time. v85.13.0
Privacy & stats says plainly that your library, statistics and searches stay in your browser and are never sent to a server, and the Statistics dialog is marked as visible only to you. v85.13.1
Shorter setting descriptions across Appearance, Visualizer, Offline, Data saver and App, so each one says what it does in a line. v85.13.2
On narrower windows the Music Explorer steps aside while the Library tab is open, giving the song list the full width. v85.14.0
Music Explorer has a Recently Added section with the newest songs in your library. Turn it on in Settings, Recommendation. v85.15.0
Music Explorer keeps a fixed height that fits the window and shows as many items as fit, trimming its fullest sections first, so Now Playing no longer pushes it down the page. It now starts with 4 recently listened items and 2 recent playlists. v85.16.0
Identify Song icon refresh in the top bar. v85.16.1
Top bar buttons are sized to their icons, so wide icons like Discord and Battery no longer crowd their neighbours and the gaps are even in any order. v85.16.2
Disguise is hidden from the top bar until you show it in Settings, Toolbar, and Discord has a plain Show or Hide choice instead of showing only while it is on. v85.17.0
Show all in From your library hides the Favourites and Playlists bars so the full list gets the whole height, and Show less brings them back. v85.17.1
When a new version is out, a prompt at the top offers to refresh, and the Refresh button fetches the new files itself, so there is no need for Ctrl + Shift + R. v85.18.0
Bolder Identify Song icon with thicker strokes that read clearly at toolbar size. v85.18.1
The Playlists row on the Library tab shows your playlists in a shuffled order each visit, and keeps that order while you use the page. v85.18.2
Share settings in Settings, App makes a link that copies your theme, appearance, visualizer, keyboard shortcuts and layout to another device. Songs, playlists and linked folders stay put, and a custom background picture is chosen again on the other device. v85.19.0
Share links get their own short paths: /settings/ for settings (old /share/settings/ links still work), /theme/ to preview and keep someone's look, /queue/ to play a queue in order, and /mix/ to open a Mix Lab mix from the same picks. /add?url= opens a YouTube link ready to add, /search?q= fills in the library search, and /settings opens Settings. v85.20.0
Security hardening that changes nothing you do: song share pages accept only real video ids, everything from the shared song cache, Billboard charts and recognition results is escaped before it is shown, the app page now runs only its own scripts, and the music APIs have per-visitor limits set far above normal use (a long download queue just waits a moment instead of failing). v85.21.0
YouTube search and playlist import limits raised far higher, since the key pool has plenty of room. v85.21.1
Removed the leftover third-party hit counter, and every script the site loads from a CDN is now checked against a fixed fingerprint, so a tampered copy is refused instead of run. v85.22.0
Advertisements fully removed, once and for all: the ad banners, the setting that turned them on and every line of code behind them are gone, so SweetEscape has no ads at all. v85.23.0
Access codes: paste one into Settings, App to lift the download, search and lyrics limits on that device, for grabbing a whole library at once. The code never leaves the device in share links or backups. v85.24.0
Offline songs only no longer races through every YouTube song: next and previous jump straight to the nearest song with an offline file, previous works again, and the up next and previous previews only list songs that will actually play. v85.24.1
The version check now always asks the server, so the app can no longer think it is up to date when it is not, and new versions reach every open tab again. v85.24.2
Choose how the Library tab looks: pick Classic, Gallery, Compact or Just songs when you first arrive or in Settings, Library, then show, hide, drag, rename and resize each shelf and choose its look and order. Keyboard shortcuts now live with the rest of your settings, so backups and shared settings carry them the same way. v86.0.0
The Library page is now customized on the page itself: press Customize this page at the bottom to move, hide, rename and restyle each part with a live preview, and the out-of-place grid button in the search box is gone. One cover size now applies to the whole page so rows always match, the song list keeps its covers, and two new rows can be shown: Jump back in, for what you played last, and Artists. Gallery is replaced by Shelves. v86.1.0
The Library page has far more style to choose from, and every combination is built to look right. Customize this page starts from seven layouts (Classic, Shelves, Gallery, Mosaic, Videos, Compact and Just songs) and sets one style for the whole page: cover size, square or wide covers, sharp, soft or round corners, cards, open or lined panels, small-caps or large titles, names under covers or on hover, and tight, normal or airy spacing. Every part can be a row, a grid or a list showing 1 to 4 rows, the rest of the page or everything, covers line up in the same columns across the page, buttons fold into icons on narrow screens, and Surprise me rolls a random layout. Searching for songs in the playlist editor and in the queue matches what you type again. v86.2.0
Library page fixes: the stray sideways scrollbar that sometimes appeared under a row of covers is gone, and the Library's buttons and panels now use the same square-cornered buttons and corner sizes as the rest of the app instead of round pills. v86.2.1
The Small cover size in Customize this page is now much smaller, and it shrinks everything evenly: cover tiles, artist photos, list rows, the Favourites banner and the names under covers. Large also scales its text up to match. v86.2.2
Customize this page now opens a floating panel you can drag anywhere, so the Library behind it stays fully visible and shows exactly how it will look as you change things. Hovering a section in the panel outlines it on the page, and on phones the panel sits at the bottom of the screen. The default Medium cover size is also smaller, so the Classic view shows more and looks lighter. v86.3.0
Theme and Background & glass are now one Settings tab, Theme & background. Its Edit theme & background button opens a floating panel you can drag anywhere, with the whole app visible behind it, so every colour, the glass and the background change on screen as you edit, with no Save button to press: each change saves by itself. On phones the panel sits at the bottom of the screen. v86.4.0
Theme & background fixes: your saved button text, shadow, error and YouTube red colours now load properly instead of resetting, so changing another colour no longer overwrites them. Arrow keys on a slider or dropdown in a dialog or floating panel now move that control instead of skipping songs or changing the volume, and opening the Theme or Library panel closes the other so they never stack. v86.4.1
Customize this page is now a small sliders button beside Modify Library instead of a button at the bottom of the Library tab, so that space goes to your music and one more row can fit. v86.4.2
Next: now always names the song that will really play. With Offline songs only on (Settings, Metered connection) it skips past songs that need YouTube, including queued ones, and it updates right away when you switch that setting, link or unlink files, or turn playlist looping on or off. The list over the next button follows the same order, and shows what the button does even while a song is looping. v86.4.3
Hovering the next or previous button now keeps its song list in step: press the button and the list moves on to the new songs instead of disappearing. Move your mouse onto the list and click any song to play it; a queued song you click plays first and the rest of the queue stays. v86.4.4
Playing a song from the Library tab, search, Music Explorer or Mix Lab no longer starts with loop already on. A loop left on from an earlier song, or from the queue, is switched off when you pick something new to play, the same as playlists already did. v86.4.5
Scrolling over a row of covers with the mouse wheel or an up-and-down trackpad swipe now glides smoothly and settles neatly on a cover, instead of jumping and snapping. v86.4.6
Lyrics Maker stays quick through long songs: each line you timed used to leave behind hidden mouse tracking for every earlier line, so it got slower the longer you worked. The playback speed menu had a smaller leak of the same kind, also fixed. v86.4.7
Listening time no longer keeps counting after the music has stopped (at the end of a playlist, when a song ends with autoplay off, or after switching to another song that never starts). The background timers for the progress bar and lyrics also stop when nothing needs them, which saves battery. v86.4.8
The playlist panel is much lighter on long playlists: it used to rebuild every row several times per song and on every play and pause, and now only moves the highlight. It also stops jumping back to the playing song when you pause while scrolled elsewhere, and moving the panel to the other side clears the search results along with the search box. v86.4.9
The Library tab uses less memory in long sessions: sections that refresh as you play and star songs now let go of their old covers, which used to stay in memory when a section was set to show every song. v86.4.10
Skipping quickly between songs with offline files always plays the song you ended on; a slower file from an earlier song could load late and take over. If a YouTube video fails and you pick another song straight away, your pick is no longer skipped a second later. v86.4.11
Queue fixes: after the queued songs finish, playback carries on with the playlist you were in instead of jumping to somewhere in your library, and the playlist panel stays usable meanwhile. The Loop Previous Song Forever block now really replays the song instead of stopping the music, the Stop block also stops offline files, and lyrics and the song name are right for queued songs that are not in your library. v86.4.12
Deleting a song from your library while another one plays no longer makes the player show, and then play, the wrong song. Editing a song while the playlist panel is open no longer reports an error, the new name shows up everywhere at once, and deleting the playing playlist keeps the right song name on the player. v86.4.13
Opening and closing the Customize your Library and Theme & background panels no longer uses more memory each time. v86.4.14
Exporting a theme when the browser blocks the clipboard now opens a box with the theme code to copy, instead of doing nothing. v86.4.15
Dragging the volume slider saves the volume once when you stop, instead of writing to storage on every tiny movement. v86.4.16
Fixed Library search results and sections getting cut off. Deleting letters after a search with no matches squeezed the results into a thin strip, and searching after opening a section with Show all left the list scrolled partway with its top hidden. Results now always start at the top and fill the same space as the Library page, and clearing the search puts you back where you were, with the section you had opened still open. v86.4.17
In glass mode, pasting a YouTube link into Add Song put the video thumbnail on top of the dialog, covering its close button and the Import/Export tab. The thumbnail now stays in the corner of the window, as it does with solid panels. v86.4.18
The introduction and tutorial have all new screenshots: glass panels over a sunset photo, and a library of well-known songs with their album covers. v86.4.19
Share settings links no longer include the website you saved under Disguise, and opening an older link that has one leaves yours unchanged. v86.4.20
The library and Music Explorer now open with the settings from the shared link: the Classic library layout, library order reversed and not sorted alphabetically, Recently Added shown after Recently Played Playlists, and three items each for Recently Added and Recently Played Playlists. v86.4.21
The whole interface is now sized relative to your browser's text size, so if you set a larger default font in your browser settings, SweetEscape grows with it. At the standard size nothing looks different. v86.5.0
Version 87, a new look. SweetEscape now fills the whole window at every size instead of a 1000px column, and on big monitors everything grows in proportion, up to one and a half times on a 1440p screen. The library runs all the way down to the player bar, and covers are sized from the space you have rather than fixed sizes, so Fill the page keeps at least three rows of songs whenever they fit. On computers the player bar is half as tall, with the song on the left, the controls and progress in the middle and the volume on the right. Lyrics fill the tab, and starting with the player bar hidden no longer leaves an empty strip at the bottom. v87.0.0
The introduction and tutorial screenshots now show the full-window layout and the new player bar. v87.0.1
The Billboard Hot 100 chart and the lyric maker now open truly full screen, without a thin border of the page showing around the edges. v87.0.2
The Library, Playlists, Now Playing and Lyrics tabs light up in your theme colour when you hover over them. v87.0.3
Songs in From your library get bigger covers and text on large screens, so the list you use most stays easy to read instead of shrinking next to the album art. v87.0.4
The player bar shows the album cover of the song that is playing, next to its name. v87.0.5
Choosing left, centre or right for the player controls now lines the buttons up on that side of the bar, while the song stays on the left and the volume on the right. v87.0.6
Pressing the playlist button when no playlist is playing now tells you why nothing opened, instead of doing nothing. v87.0.7
The player bar has a queue button next to the playlist button, with a new queue icon that shows a list you can reorder. v87.0.8
The speed menu has a slider beside the usual steps: drag it for any speed in between, like 1.15x, the way YouTube does. The speed keys step to the next quarter from wherever you are. v87.0.9
Drag the top edge of the player bar down to hide it, like resizing a window. While it is hidden, a small tab waits at the bottom of the window and slides out when your mouse comes near: click it or pull it up to bring the bar back. v87.0.10
The two round buttons in the bottom left corner are gone: hide the player bar by dragging its edge, and choose left, centre or right for the playback buttons in Settings, Toolbar. The page uses the freed space. v87.0.11
The speed slider now looks like the rest of the app's sliders, with a thin track and a round handle in your theme colour. v87.0.12
Dragging the speed slider no longer makes the speed menu and button jump in width as the number changes. v87.0.13
The queue button uses a bolder icon, an arrow beside a list, so it matches the size of the other player buttons. v87.0.14
In glass mode, an open window or the queue now hides the page and any windows behind it, so you only see it over your background picture. v87.0.15
On tall screens such as a tablet held upright, the library no longer settles for one row of tiny covers above an empty gap; the covers grow to use the space. v87.0.16
Picking a speed on the Now Playing page applies and saves it once instead of twice. v87.0.17
The tutorial and introduction pictures show the current player: the album cover and queue button in the player bar, no corner buttons, and glass windows over your background. v87.0.18
The introduction page shows how many visits SweetEscape has had, counting up to the latest number. v87.0.19
Glass mode uses less power while music plays: the page no longer rechecks for open windows on every progress update. v87.0.20
Playing music uses much less power: the progress clock no longer makes the browser restyle the whole library four times a second. v87.0.21
The Now Playing tab is redesigned: a large album cover sized to the window, the title and artist in bigger type, centred controls with a bold play button, a queue button, and speed and volume in a tidy row below. On a tall or narrow window the cover sits above the controls. v87.0.22
Premade themes: Settings, Theme & background has a new gallery of ready-made looks. Each card shows the app in that theme; Preview puts it on your own library with Keep and Revert, and keeping it saves the colours, glass style and background photo in the browser. Nothing loads until you open the gallery. v87.1.0
Saved Themes now remember the whole look: glass style, background settings and the background photo, so switching between saved themes swaps the photo too. Each saved theme shows its photo in the list, and keeping a premade theme adds it to Saved Themes. v87.2.0
The visualizer shows again in solid mode: it appears around and between the panels instead of hiding behind the app, and a background picture or gradient now shows there too. With both off, solid mode looks the same as before. v87.3.0
In glass mode, dialogs, menus, the speed options, toasts and the queue are now windows onto your background: the app underneath vanishes only where the window sits and you see your picture straight through it, with no blur and no darkening. Everything around it stays exactly as it was. With no picture, glass shows your Background colour instead of an accent-coloured glow, and the Blur setting of 0 now really means no blur. v87.4.0
Buttons hover consistently: filled buttons turn your Hover colour, plain buttons get an accent outline. Prepare Lyrics, Next: Record Timing, Save to Song and the Find Lyrics buttons no longer go blank on hover, the timer's Set button no longer turns blue, the lyric recorder's buttons follow your theme, and glass Primary buttons keep the Hover colour on their edge. v87.5.0
The confusing YouTube Red colour is gone from the theme editor, saved themes, theme codes and the karaoke page. The buttons that used it (Open YouTube Video, Billboard play and Listen) now use your accent colour and hover to your Hover colour, and the YouTube icon in search suggestions is neutral. Existing themes keep working. v87.6.0
A saved theme with no background picture now always switches to your Background colour, including themes saved before photos were remembered and themes that came from a share link; before, the old picture stayed. Your pictures are never deleted by applying a theme. The picture box says when no picture is set and shows your Background colour. v87.7.0
Tidied the page markup: removed seven leftover closing tags and added the missing body tag. The page is built exactly the same as before, so nothing looks or works differently. v87.8.0
Lyrics, rebuilt. Lyrics finder: Find lyrics now asks LRCLIB, Musixmatch, Genius and lyrics.ovh in turn, so one service going down no longer breaks it, brings back timed lyrics whenever a library has them, and drops Genius tags like [Chorus] and [Verse 1]. Subtitles removed: the YouTube subtitle import is gone, along with the key it exposed. Save without timings: the lyrics editor's first step has a clear Save lyrics button, so timings are optional. Find automatically: a new option, off by default, fills in lyrics for songs that have none when you open the Lyrics tab. Edit any time: the song editor has Find lyrics and Lyrics editor buttons, and the pencil above the lyrics opens the editor, all without playing the song. New lyrics editor: two plain steps, Words and Timing, with a big Tap button (Space), Undo that rewinds for another go, and 0.5× and 0.75× speeds for precise tapping. Bigger timeline: every line is a large block you drag to move, with zoom, a whole-song strip to jump around, and a live time readout while dragging. Fine-tuning: type an exact time, nudge a line by 0.1s, use the arrow keys, or shift every line at once; times are saved to a hundredth of a second, and lines left untimed are placed between their neighbours. Offline mode: with Offline songs only on, lyrics are never looked up online and you are told network requests aren't allowed. Lighter and faster: the editor loads only when you open it, the app downloads about 75 KB less, and the playing line is found faster. v88.0.0
Lyrics fixes: lyrics without timings no longer jump back to the top each time you pause and resume a song, and following the playing line now scrolls only the lyrics box, so the rest of the page stays where you left it. v88.1.0
Lighter playback clock: the progress bars and time readouts are updated from one place and only when something actually changes, so a playing song makes far fewer page updates and uses less battery. v88.2.0
Smoother lyrics: the playing line now glides between lines without the page re-measuring every frame, the lyrics box and its lines use the app's rounded corners, and the lines no longer shift sideways when the box starts to scroll. v88.3.0
Glass dialogs stand out: when a dialog or the queue opens in glass mode, everything around it gets a slight blur and dim, while the dialog itself still shows your background picture clearly. v88.4.0
LRCLIB, deeper. Share your timings: once every line of a song is timed, the lyrics editor's new Share to LRCLIB button sends them to LRCLIB, the free lyrics library many music apps use, so everyone gets them. Filed under the right version: you confirm the track, artist and album, the length comes from the exact recording you timed against, SweetEscape checks what LRCLIB already has first and sends nothing if it already holds timings for that track, asks you to confirm when LRCLIB only knows the song at another length, never shares sped-up, slowed or nightcore edits, and makes remix or live versions say so in the track name. No account: LRCLIB's anti-spam check runs right in your browser in a few seconds. Better matches: Find lyrics now asks LRCLIB for the version with the same length as your song first and prefers timed lyrics that fit it, and SweetEscape identifies itself to LRCLIB as a registered app. Standard LRC: timed lyrics are now stored in the standard LRC format ([01:23.45]A line), the same as .lrc files and other music apps; your existing lyrics, playlists and backups are converted automatically and nothing changes in how they play, and LRC files with several times on one line or word timings now open correctly. v89.0.0
Easier lyric timing: the Timing step shows three lines again, like listening along: the line being sung now in the middle, the line before it above and the next line (the one to tap) below, and once every line is timed they follow the song so you can check your timings. Fixed: tapping the last line now finishes timing instead of leaving Tap on that line, where another press quietly re-timed it. v89.1.0
Share timings you already have: songs whose lyrics are already fully timed now show Share to LRCLIB as soon as the lyrics editor opens, without timing them again; it loads the recording and opens the sharing step for you. v89.2.0
Timed lyrics found more often: Find lyrics now searches LRCLIB by the song's full title, keeping parts like (From ...) that it used to cut off, and when the best match only has words it picks a timed copy of the same song with the same length instead, so songs such as К.У.К.Л.А. come back with timings. Remixes, live and other versions are never swapped in. v89.3.0
Songs loop by default: playing a song from your library, search or anywhere else now turns Loop on, so it keeps repeating until you turn Loop off or pick another song. Playlists still play through. v89.4.0
Quieter console: the version check no longer throws errors when the site can't be reached (it shows the version you already have), the visitor counter fails silently, and the share target in the app manifest names its form type. v89.5.0
Faster offline: with Offline songs only on, or no connection, YouTube search answers straight away instead of retrying five times, so the loading spinner no longer keeps spinning. v89.6.0
New toolbar: every button at the top right has a fresh icon in one matching outline style, with a hover highlight and a clearer Identify Song mark, and a new signal-bars button turns Metered connection on or off in one click (Settings, Toolbar can move or hide it). v90.0.0
Quick Discord switch: right-click the Discord button at the top right to turn Rich Presence on or off without opening its window. v90.1.0
Familiar toolbar icons: the buttons at the top right are back to the same icon style as the rest of the app, keeping the hover highlight, the clearer Identify Song mark and the Metered connection button, which shows a gauge while it's on. v90.2.0
Dialog icons fixed: the icons in the titles of Settings, Find songs, the changelog and Edit song show their own symbol again instead of a filled square. v90.3.0
Discord stops knocking: when the SweetEscape RPC desktop app isn't running, the page no longer keeps trying to reach it; after three visits without it, it waits until you press Connect, and the Discord window says why. v90.4.0
Truly offline: with Offline songs only on, the app uses no data at all: no artwork, update checks, visitor count, feedback form or YouTube player load, and the app opens from the copy saved on your device. v90.5.0
Instant play/pause: the music and the button react the moment you press Space or click, the miniplayer button updates straight away, and pausing a song that is still starting is no longer ignored. v90.6.0
Tidier Settings: seven tiles instead of twelve; Appearance, Library, Controls and Power & data each hold related sections behind tabs, and rarely used options like the access code are folded away until you open them. v90.7.0
Share in one place: a new Share section in Settings lets you pick songs or whole playlists and get one link anyone can open to add them, keeps your theme, settings, queue and mix links together, opens anything shared with you from one box, and saves or restores a backup file of everything. v90.8.0
Toolbar as you knew it: the buttons at the top right look and space out exactly as before v90 again, Identify Song shows the real Shazam logo, and the Metered connection button shows signal bars when off and a crossed-out wifi sign when on. v90.9.0
Speed menu the right way up: the playback speed list reads 2x at the top down to 0.25x at the bottom again, matching the slider beside it. v90.10.0
Fewer surprises: a new automatic check opens the app before each change and confirms the speed list matches its slider, every icon draws properly and the toolbar shows all its buttons, so bugs like the upside-down speed list and the boxed dialog icons are caught before they ship. v90.11.0
Icons that look the part: Identify Song now shows the official Shazam logo, and the Metered connection button shows a plain wifi sign that sits level with its neighbours, crossed out when metered mode is on. v90.12.0
Notifications out of the way: messages now appear just below the toolbar instead of over its icons, and a new one pushes the earlier ones down so you can read them all. v90.13.0
Battery saver by itself: turn on "Turn On When Unplugged" in Settings, Power & data, and battery saver switches on when your device is unplugged and off when it is plugged in (Chrome and Edge). v90.14.0
Downloads you can follow: downloading from your library now shows one progress card with every song and its step (Convert, Save, Link), how much is saved, how many are done, and a Retry button if one fails. v90.15.0
Sharper covers offline: tick "Highest quality artwork" above Cache everything to save the largest cover YouTube has for each song. Artwork you save this way is now kept, even in libraries of thousands of songs. v90.16.0
Leaner Discord app code: the next Windows version leaves out an image library it did not need, and its parts are now checked for known security problems twice a week and before every release. v90.17.0
Covers in long lists: turn on "Show Covers in Long Lists" in Settings, Library to see a small cover beside every song in the full library list. Only covers near the screen load, and it is off by default. v90.18.0
Discord app 2.2.2: a smaller Windows download with fewer bundled parts. If you use an older version, the Discord window now offers the update. v90.19.0
Tutorial pictures up to date: the screenshots now show the new toolbar icons and the automatic battery saver setting. v90.20.0
Lighter visualizer: while music plays it now uses about half the processor time it did in our tests, and looks the same. v90.21.0
The Playlists tab is rebuilt: playlists, your mixes and your artists together on one page, with its own Customize button for ready-made looks, cover size, corners, and moving, renaming, hiding or restyling each part. Start a new mix plays songs you don't have yet and keeps adding more so it never runs out; it's saved with your playlists, picks up where you left it, and any song in it can be added to your library. Mix Lab is now called Mixtape and opens right inside the Playlists tab, with a Save mix button. From an artist and From YouTube moved into the New button. v91.0.0
Mixes are easier to follow: Mixtape is gone as a name. The Playlists tab now has New music for you with one Play button and moods, and Choose songs opens Make a mix, where you pick the songs it is based on. Buttons say what they do: Different songs, Save to playlists and Add all to library. v91.1.0
Search in the Library tab now finds new music too: your own songs come first, then songs and artists you can add. Press Enter for the top suggestion, pick a song to see its official uploads, or open an artist to browse their songs right there. A YouTube button in the search box finds covers, remixes and fan-made songs. Suggestions can be turned off in Settings, Privacy, and stay off while you’re offline. The Global library, its Billboard chart and random picks, and the "topic" button are gone. v92.0.0
Search suggestions no longer grey out while you type: they stay put and swap in place when new ones arrive, covers don’t reload, and searches you already made show instantly. v92.0.1
A tidy-up: the Playlists tab is now built just after the page shows instead of holding it up, search suggestions draw faster in big libraries, and applying a theme code that includes an error hover colour works again. v92.0.2
The Billboard Hot 100 is back. Music Explorer shows the top of this week’s chart: click a song to play from there, or the heading to see all 100 in the Playlists tab, with how far each song moved, its best place and weeks on the chart. Playing it doesn’t save anything; Save to playlists keeps that week’s chart under its date. It takes the place of Recently Added, which returns by itself when you’re offline. Settings, Library, Music Explorer sets how many songs show, where, and what fills in offline. v93.0.0
Show all opens much faster in big libraries: with 1,000 songs it took about a sixth of the time in tests and uses far less memory, because only the songs near the screen are drawn. This covers From your library and Favourites. In lists over 60 songs, use the library search instead of Ctrl+F to find a song. v93.1.0
Fixed the visualizer being invisible in recent versions of Chrome, even with it turned on and music playing. v93.1.1
The visualizer and moving backgrounds now always rest while another window is in front, and carry on when you come back. This used to be a battery saver option, so it’s gone from that list. v93.2.0
When the tab is hidden or minimised, only the music and what it needs keeps running. The page is no longer redrawn and big covers aren’t downloaded for songs you don’t see, and everything catches up the moment you come back. v93.3.0
Started testing a small phone version. There’s nothing new to use yet: an unlisted test page checks whether saved songs keep playing on an iPhone while it’s locked and offline. v93.4.0
Fixed the phone test page not opening. v93.4.1
New phone version for iPhone at /phone. Add it to your Home Screen to play saved songs with the phone locked and offline. It imports your PC library from a backup file, links MP3s from the Files app, and has playlists, a queue, lyrics, YouTube search and downloads. v94.0.0
