# CODEMAP

Generated index of `public/script.js` and the dialogs in `public/index.html`, so a
method can be located without searching a 600 KB file. Regenerate with:

```bash
node scripts/codemap.js
```

Line numbers are navigation hints for `sed -n`, not guarantees — if the line does
not hold what this file claims, regenerate, or `grep -n "  methodName("`.

| Source | sha256 (first 12) | Lines |
|---|---|---|
| `public/script.js` | `b2ca2843da86` | 24998 |
| `public/index.html` | `4801d55617ae` | 1582 |
| `public/lite.js` | `b2904471eea5` | 458 |
| `public/karaoke-player.js` | `4b518f845ba5` | 678 |
| `public/karaoke-encoder.js` | `d277db62d9e9` | 147 |
| `public/sw.js` | `c886f1d2ca5d` | 434 |

---

## Reading `public/script.js` cheaply

- 97 lines are longer than 300 characters (the machine-formatted
  `innerHTML` template literals; the longest is ~3.9 KB). A single `grep -n` that hits
  several of them dumps tens of kilobytes. Search with `grep -o`, or pipe through
  `cut -c1-200`, and only widen once you know which line you want.
- Read by range (`sed -n '1200,1260p'`) rather than opening the file.
- `UI` factory: lines 1-85. `AdvancedMusicPlayer`: line 350 onwards.

---

## `UI` factory (4 members)

`el` 3 · `icon` 13 · `button` 16 · `modal` 37

---

## `AdvancedMusicPlayer` by topic (980 methods)

Names only. `grep -n "^  name(" public/script.js` gives the current line, and a name
here that you cannot find has been renamed since this file was generated.

### Startup & database

`_initialize` · `initDatabase` · `loadSettings` · `saveSetting` · `loadSongLibrary` · `saveSongLibrary` · `saveSingleSong` · `loadPlaylists` · `savePlaylists` · `savePlaylist` · `loadRecentlyPlayed` · `loadDiscoverMoreSettingsOnStartup` · `loadDiscoverMoreSettings` · `loadLibrarySortValue` · `loadLibraryReverseValue` · `loadVisualizerValue` · `loadLibrarySortSetting` · `loadLibraryReverseSetting` · `loadLibraryLayout` · `repairEncodedFields` · `repairEncodedStoredText` · `cleanupGhostEventListeners` · `loadInstructions` · `saveArtistPlaylist` · `saveRecentlyPlayedSong` · `saveRecentlyPlayedPlaylist` · `loadLyricsStageSong` · `saveLyricsFromModal` · `saveQueue` · `loadQueue` · `loadThemeMode` · `loadAlbumArt` · `loadCustomTheme` · `loadCustomThemeColors` · `saveNamedTheme` · `loadSavedThemesList` · `loadBatterySaver` · `saveBatterySaver` · `loadDataSaver` · `saveDataSaver` · `loadLeaveGuard` · `loadOfflineFolder` · `saveOfflineFolder` · `loadFolderLinkerFiles` · `saveFolderLinks` · `loadMoreGlobalLibraryArtistSongs` · `cleanupMixLab` · `saveMixLabSeeds` · `loadToolbarLayout` · `loadSearchHistory` · `loadRecommendations` · `loadRandomRecommendations` · `loadBillboardHot100Top3` · `loadMoreYouTubeLibraryResults` · `loadKeybinds` · `saveKeybinds` · `loadDiscordSettings` · `saveDiscordSettings` · `saveListeningStatsSetting` · `saveListeningTime` · `cleanupTemporarySongPlayer` · `loadVersion` · `loadAndShowChangelog` · `cleanup` · `cleanupLocalAudio` · `cleanupVisualizer` · `cleanupVirtualScroll` · `cleanupDiscoveryObserver` · `cleanupMiscState` · `saveCurrentState` · `clearTimersAndIntervals` · `cleanupYouTubePlayer` · `gracefulDatabaseClose` · `cleanupBillboardAndGlobalLibrary`

### Song library

`_setupLibraryModificationModalTabs` · `switchLibraryModificationTab` · `handleLibrarySortToggle` · `handleLibraryReverseToggle` · `addSongToLibrary` · `_dropLibrarySongs` · `renderSongLibrary` · `renderLibraryView` · `_libraryLookClasses` · `_startLibraryRender` · `_measureLibraryColumns` · `_applyLibraryColumns` · `_fitLibraryCovers` · `_buildLibrarySection` · `_refreshLibrarySection` · `_releaseLibraryObservers` · `_buildLibraryShell` · `_libraryHeadButton` · `_buildLibraryEmpty` · `_fillLibraryBody` · `_toggleLibraryExpanded` · `_buildLibraryLayoutTip` · `customizeLibrary` · `finishLibraryEditing` · `_libraryTabsHtml` · `_librarySelectHtml` · `_openLibraryPanel` · `_closeLibraryPanel` · `_renderLibraryPanel` · `_buildLibraryPanelSection` · `_spotlightLibrarySection` · `_bindLibraryPanel` · `_commitLibraryEdit` · `_focusLibraryEdit` · `_surpriseLibraryLayout` · `_librarySectionTitle` · `_cleanLibraryTitle` · `_libraryPresetLayout` · `_libraryLayoutSection` · `_normalizeLibraryLayout` · `_storeLibraryLayout` · `_setLibraryLayout` · `_libraryPresetKey` · `applyLibraryPreset` · `_buildLibraryPresetCards` · `_buildLibraryPresetCard` · `_buildLibrarySketch` · `renderLibraryLayoutPanel` · `_setupLibraryLayout` · `_sortLibrarySongs` · `_libraryEmptyText` · `_buildFavoritesSection` · `_buildLibraryChip` · `_libraryArtists` · `_bindLibraryTiles` · `_libraryByVideoId` · `_libraryListHeight` · `_rememberLibraryView` · `_restoreLibraryView` · `setupSongLibraryDelegation` · `_hasActiveLibraryFilter` · `filterLibrarySongs` · `handleLibrarySearchInput` · `showAddToLibrarySuggestion` · `_syncLibraryPlayingState` · `toggleFavorite` · `syncFavoritesOnLoad` · `batchFavoriteUpdate` · `updateFavoritesPlaylist` · `getFavoritesPlaylist` · `createFavoritesPlaylist` · `openSongEditModal` · `updateSongDetails` · `openLibraryModal` · `closeLibraryModal` · `initLibraryFilter` · `_applyLibraryFiltersAndRender` · `resetLibrarySearchTimeout` · `_refreshLibraryAfterStars` · `addSongToSelectedPlaylist` · `openLyricsLibraryModal` · `exportLibrary` · `importLibrary` · `initGlobalLibraryDebouncedSearch` · `handleGlobalLibraryDebouncedSearchInput` · `executeGlobalLibraryCatalogSearch` · `renderGlobalLibrarySearchSuggestionsDropdownLoading` · `renderGlobalLibrarySearchSuggestionsDropdownError` · `renderGlobalLibrarySearchSuggestionsDropdown` · `closeGlobalLibrarySearchSuggestionsDropdown` · `handleGlobalLibraryArtistCardClick` · `renderGlobalLibraryArtistSongsGrid` · `closeGlobalLibraryArtistSongsGrid` · `handleGlobalLibrarySongCardClick` · `renderGlobalLibrarySongDetailCardLoading` · `renderGlobalLibrarySongDetailCardError` · `renderGlobalLibrarySongDetailCard` · `closeGlobalLibrarySongDetailCard` · `normalizeGlobalLibrarySearchKey` · `resolveGlobalLibrarySongYouTubeId` · `fetchGlobalLibrarySongFromYouTube` · `runGlobalLibraryYouTubeSearch` · `populateAddSongToLibraryModalFromGlobalLibrary` · `returnToGlobalLibraryPreviousView` · `addPremadePlaylistToLocalLibrary` · `watchGlobalLibraryInset` · `getMixLabLibraryIndex` · `isMixLabTrackInLibrary` · `submitLibrarySearch` · `_openPlaylistFromLibrarySearch` · `syncMixLabLibraryState` · `addMixLabTrackToLibrary` · `addBillboardSongToLibrary` · `searchYouTubeForLibraryMatches` · `_requestYouTubeLibraryMatches` · `renderYouTubeLibrarySearchResults` · `createYouTubeLibraryResultCard` · `setupYouTubeLibraryResultsDelegation` · `favoriteCurrentSong` · `focusLibrarySearch` · `addTemporarySongToLibrary`

### Playback & queue

`_setupSpeedButton` · `_stableShuffle` · `_shuffleArray` · `playSong` · `playSongById` · `togglePlayPause` · `playNextSong` · `playPreviousSong` · `playSongFromPlaylist` · `_queueSongPlaying` · `seekMusic` · `seekBy` · `setVolume` · `adjustVolume` · `showVolumeIndicator` · `_endSongLoop` · `toggleLoop` · `togglePlaylistLoop` · `updatePlaylistLoopButton` · `toggleAutoplay` · `initializeAutoplay` · `setPlaybackSpeed` · `_applyPlaybackSpeed` · `_showPlaybackSpeed` · `_savePlaybackSpeed` · `toggleSpeedOptions` · `playNextNonSkippedSong` · `updateProgressBar` · `togglePlaylistSidebar` · `togglePlaylistSidebarMode` · `togglePlaylistSidebarSide` · `_queueRecentlyAddedRefresh` · `addToQueue` · `addLoopBlock` · `removeFromQueue` · `clearQueue` · `shuffleQueue` · `duplicateQueueBlock` · `_debouncedSaveQueue` · `_dropBlockedQueueSongs` · `_consumeQueueHead` · `reorderQueue` · `updateQueueVisualIndicators` · `showQueueNotification` · `_queueRefreshPanel` · `_queueBuildOverlay` · `showQueueOverlay` · `_queueRenderRows` · `_queueBuildRow` · `_queueBindDrag` · `_queueBindSearch` · `addQueueStyles` · `isVisualizerQueued` · `queueVisualizerFrame` · `setFolderLinkerProgress` · `stepPlaybackSpeed` · `seekToFraction`

### Playlists

`sharePlaylist` · `checkIncomingPlaylistShare` · `showSharedPlaylistPrompt` · `importSharedPlaylist` · `_orderPlaylists` · `_buildPlaylistsSection` · `_buildPlaylistChip` · `_buildCreatePlaylistChip` · `_buildPlaylistTile` · `_buildPlaylistCover` · `_buildCreatePlaylistShelfTile` · `createPlaylist` · `openNewPlaylistDialog` · `renderPlaylists` · `_sortedPlaylists` · `_buildPlaylistsHome` · `_bindPlaylistGridDrag` · `_searchPlaylists` · `_buildPlaylistResults` · `_buildPlaylistRow` · `_bindPlaylistItem` · `_activatePlaylist` · `playTopPlaylistSearchResult` · `_artistPlaylistState` · `openArtistPlaylistDialog` · `openPlaylistEditModal` · `_editPlaylistSongs` · `_playlistArtistSummary` · `_newPlaylistEntry` · `downloadPlaylist` · `duplicatePlaylist` · `openAddToPlaylistMenu` · `updatePlaylistSelection` · `closePlaylistModal` · `deletePlaylist` · `_removePlaylist` · `_restorePlaylist` · `playPlaylist` · `getPlaylistDurationText` · `renderPlaylistSidebar` · `renderPlaylistSidebarExpandedMode` · `renderPlaylistSidebarOverlayMode` · `applyPlaylistSidebarMode` · `setupPlaylistSidebarModeListeners` · `filterPlaylistSidebarSongs` · `exportPlaylist` · `showPlaylistSelectionForExport` · `exportSongsWithAllPlaylists` · `createImportedPlaylists` · `searchPremadePlaylistsSupabase` · `extendMixLabPlaylist` · `uniquePlaylistName` · `extractYouTubePlaylistId` · `_youtubePlaylistBlockReason` · `_youtubePlaylistErrorText` · `fetchYouTubePlaylistPage` · `_youtubePlaylistSource` · `_importPlaylistFromSongUrl` · `_syncPlaylistLinkHint` · `showYouTubePlaylistSuggestion` · `openYouTubePlaylistImport` · `importYouTubePlaylistSongs` · `_refreshAfterYouTubePlaylistImport` · `_announceYouTubePlaylistImport` · `undoYouTubePlaylistImport` · `importMixLabPlaylist`

### YouTube & search

`openSearchLink` · `_searchMatcher` · `_searchFold` · `_buildSearchFoldTables` · `autofillFromUrl` · `showYouTubeSearchSuggestion` · `hideYouTubeSearchSuggestion` · `searchYouTube` · `validateYouTubeUrl` · `showYouTubeThumbnailPreview` · `removeYouTubeThumbnailPreview` · `handleAutofill` · `undoAutofill` · `showGhostPreview` · `createGhostPreview` · `createGhostElement` · `positionGhost` · `setupGhostEventListeners` · `updateGhostPositions` · `removeGhostPreview` · `extractYouTubeId` · `fetchYouTubeTitle` · `stripYouTubeTopicSuffix` · `fetchYouTubeChannel` · `setupYouTubePlayer` · `initializeYouTubePlayer` · `lookUpYouTubeTitles` · `getRandomYouTubeApiKey` · `youtubeKeyIndexFor` · `_saveSearchHistory` · `rememberSearch` · `setSearchHistoryEnabled` · `_setupSearchHistory` · `getYouTubeThumbnail` · `_setYouTubeSearchBusy` · `replaceSongVideoFromSearch` · `formatYouTubeViewCount` · `autofillYouTubeVideoFromSearch` · `formatYouTubeUploadDate` · `_trackYouTubePlayStat` · `_handleStatsSearchInput`

### Lyrics & karaoke

`renderLyricsTab` · `_startLyricsInterval` · `generateKaraokeURL` · `shareKaraokeURL` · `updateHighlightedLyric` · `setupLyricsTabContextMenu` · `openLyricsMakerModal` · `initLyricMaker` · `openLyricsModePicker` · `resolveLyricsStageSong` · `parseStageLyrics` · `buildLyricsStage` · `openLyricsStage` · `closeLyricsStage` · `syncLyricsStageInset` · `setLyricsStageCover` · `readLyricsClock` · `tickLyricsStage` · `relayoutLyricsStage` · `openImportSubtitlesModal` · `setupSubtitlesImportEventListeners` · `closeSubtitlesImportModal` · `resetSubtitlesImportForm` · `convertTranscriptToLyricsHandler` · `convertTranscriptToLyrics` · `formatLyricText`

### Discovery, stats & charts

`setDefaultDiscoverMoreValuesOnStartup` · `setDefaultDiscoverMoreValues` · `handleSaveDiscoverMoreSettings` · `getCombinedRecentlyPlayed` · `showRecentlyPlayedModal` · `setupRecentlyPlayedModalListeners` · `renderRecentlyPlayedContent` · `hideRecentlyPlayedModal` · `removeFromRecentlyPlayed` · `updateRecentlyPlayedLimit` · `initSupabaseForFindSongs` · `checkGlobalSongCacheSupabase` · `insertGlobalSongCacheSupabase` · `renderMixLabSuggestions` · `syncMixLabActiveSuggestion` · `moveMixLabSuggestion` · `closeMixLabSuggestions` · `pickMixLabSuggestion` · `fetchMixLabDeezer` · `handleGlobalLinkPaste` · `displayBillboardHot100Top3` · `openBillboardHot100Modal` · `displayBillboardHot100FullModal` · `createBillboardSongElementInModal` · `closeBillboardHot100Modal` · `initShazamModal` · `handleListeningStatsToggle` · `clearListeningStats` · `_statsDayKey` · `openStatsModal` · `closeStatsModal` · `renderListeningStats` · `_renderStatsPanel` · `_syncStatsRangeTabs` · `_buildStatsSummaryHtml` · `_statsTilesHtml` · `_buildStatsSectionHtml` · `_statsRowHtml` · `_handleStatsRowKeydown` · `_statsDateLabel` · `openSongStatsModal` · `_songStatsBuckets` · `_songStatsChartSvg` · `_handleStatsShowAllClick` · `_handleStatsRangeToggle`

### Appearance & visualizer

`openThemeGallery` · `getAppearanceDefaults` · `initializeAppearance` · `setAppearanceBackgroundBlob` · `applyAppearance` · `syncBackdropImage` · `backdropImageValue` · `getAppearanceBackgroundValue` · `sampleAppearanceBackground` · `syncAlbumArtBackdrop` · `getGlassBackdropColors` · `renderAppearanceControls` · `renderVisualizerColorControls` · `handleVisualizerColorModeClick` · `handleVisualizerColorInput` · `renderAppearancePresets` · `updateAppearance` · `handleSurfaceStyleChange` · `handleAppearanceSliderInput` · `setupAppearanceListeners` · `initializeTheme` · `openThemeEditor` · `closeThemeEditor` · `previewCustomTheme` · `_readCustomThemeColors` · `handleSaveCustomTheme` · `handleThemeModeChange` · `toggleTheme` · `updateFaviconThemeFromDB` · `updateThemeIcon` · `exportTheme` · `importTheme` · `applyImportedTheme` · `resetCustomTheme` · `addSavedTheme` · `_deleteThemePhoto` · `applySavedTheme` · `deleteSavedTheme` · `_getSavedThemesRecord` · `_writeSavedThemes` · `initializeVisualizer` · `buildVisualizerBars` · `buildVisualizerBands` · `attachVisualizerAnalyser` · `resumeVisualizerAudio` · `idleVisualizerAudio` · `startVisualizer` · `stopVisualizerFrame` · `renderVisualizerFrame` · `sampleVisualizerLevels` · `sampleVisualizerWave` · `readVisualizerColor` · `vividVisualizerColor` · `invalidateVisualizerPalette` · `getVisualizerBackdropColors` · `getAutoVisualizerColor` · `refreshVisualizerPalette` · `buildVisualizerGlowSprites` · `drawVisualizerFrame` · `drawVisualizerBars` · `drawVisualizerLevels` · `drawVisualizerWave` · `drawVisualizerRibbon` · `drawVisualizerRadial` · `drawVisualizerGlow` · `destroyVisualizer` · `refreshVisualizerPower` · `syncVisualizerUI` · `renderVisualizerStyleOptions` · `handleVisualizerStyleClick` · `setVisualizerStyle` · `clampVisualizerGain` · `renderVisualizerGainLabel` · `handleVisualizerGainInput` · `handleVisualizerToggle` · `isGlassSurface` · `isVisualizerShown` · `restorePageAppearance`

### Modals, notifications & UI chrome

`_checkControlBarVisibility` · `showImportBackupModal` · `showWelcomeModal` · `showSidebar` · `hideSidebar` · `watchControlBarInset` · `switchTab` · `cycleToNextTab` · `initNowPlayingTab` · `showNowPlayingTab` · `hideNowPlayingTab` · `openDisguiseModal` · `buildDisguiseModal` · `syncDisguiseModal` · `openTimerModal` · `toggleControlBar` · `setControlBarVisible` · `_watchBarTab` · `_setupControlBarDrag` · `showExportModal` · `showImportModal` · `closeImportModal` · `handleSettingsModalClick` · `showNotification` · `getControlBarInset` · `dismissNotifications` · `openDiscordModal` · `closeDiscordModal` · `_discordRefreshModal` · `initDownloadModal` · `suspendHiddenTabWork` · `openTemporarySongSampleModal` · `closeTemporarySongSampleModal` · `createTemporarySongModal` · `showChangelogModal` · `setupChangelogModal`

### Input, keybinds & escaping

`setupGuideHotkey` · `setupKeyboardControls` · `_dragFloatPanel` · `escapeHtml` · `decodeHtmlEntities` · `handleUrlPaste` · `_setupSongItemDragDrop` · `_dragVertical` · `_dragListRow` · `showPastedLinkCard` · `_keybindsFromRows` · `_migrateKeybinds` · `_applyKeybinds` · `_keybindValue` · `_keybindRepeats` · `runKeybind` · `_runValueKeybind` · `formatKeybind` · `_fillKeybindChip` · `_keybindList` · `_keybindLabel` · `renderKeybindsPanel` · `_keybindRow` · `_keybindValueRow` · `_setupKeybindsPanel` · `filterKeybinds` · `startKeybindRecording` · `stopKeybindRecording` · `addKeybind` · `removeKeybind` · `resetKeybind` · `addValueKeybind` · `resetKeybindsToDefault` · `_confirmKeybind`

### Settings, import & export

`exportFullBackup` · `importFullBackup` · `_discordSendBackup` · `_discordOfferRestore` · `_songDownloadBtnHtml` · `disguiseIconUrl` · `applyFaviconDisguise` · `showExportDropdown` · `hideExportDropdown` · `addImportedSongsOneByOne` · `setupExportButtonListeners` · `handleOpenSettings` · `handleCloseSettings` · `initializeSettingsContent` · `showSettingsSection` · `getSetting` · `syncMixLabImportButton` · `openSettingsSection` · `initDiscordConnection` · `closeDiscordConnection` · `sendDiscordRPC` · `updateDiscordButtonUI` · `_discordRefreshSteps` · `_discordShowError` · `_discordShowSuccess` · `_discordSyncPreview` · `_discordSyncFields` · `_discordOnFieldEdit` · `_discordResetFields` · `_discordSendNow` · `_discordScheduleSend` · `_discordGetAuto` · `_discordGetEffective` · `_discordSyncLastUpdate` · `_discordStartLastUpdateTick` · `_discordStopLastUpdateTick` · `_discordPlayback` · `_discordAppOutdated` · `_discordRefreshInstallHint` · `_discordLaunchApp` · `_discordRetry`

### Uncategorised

`_syncInitialUI` · `_setupComponents` · `_handleInitializationError` · `_recoverFromStaleCache` · `initializeElements` · `setupEventListeners` · `_setupDelegatedListeners` · `setupNavigationGuards` · `openGuide` · `addDismissLayer` · `topLayer` · `_layerShown` · `_layerAbove` · `_typingKey` · `closeTopLayer` · `renderInitialState` · `debounce` · `deleteSingleSong` · `_getAllStoreRows` · `_putAllStoreRows` · `_buildBackupCode` · `_offerRelinkAfterRestore` · `_relinkFromFolder` · `checkIncomingLink` · `openShareLink` · `openAddLink` · `_getDefaultSectionOrder` · `_renderSectionOrderUI` · `_moveSectionOrderRow` · `removeSong` · `_rankSongs` · `_compareText` · `_openFloatPanel` · `_buildFloatPanelHead` · `_placeFloatPanel` · `_orderSongs` · `_buildRecentSection` · `_buildSongsSection` · `_buildTileMeta` · `_buildSongShelfTile` · `_buildSongChip` · `_buildArtistChip` · `_buildArtistTile` · `_buildArtistsSection` · `showArtistSongs` · `_buildHorizontalScroller` · `_buildWheelGlide` · `_buildCoverImage` · `_songCountText` · `_rootFontSize` · `_mountVirtualScroll` · `_destroyVirtualScroll` · `createSongElement` · `_songIndicatorsHtml` · `_syncSongRow` · `apiFetch` · `setupAccessCode` · `callArgs` · `safeUrl` · `_buildFilterHint` · `playFirstVisibleSong` · `_syncEmbedWarning` · `_confirmBlockedAdd` · `checkVideoRestrictions` · `_probeEmbed` · `parseVideoTitle` · `removeNoisePatterns` · `extractFeaturedArtists` · `_applyFilters` · `_renderLanguageFilterList` · `_detectSongLanguage` · `_detectTextLanguage` · `_artistCredits` · `_artistKey` · `_artistIndex` · `_buildArtistRow` · `showUndoToast` · `handleSongNameRightClick` · `_playSourceIndex` · `_syncTransportDisplays` · `_activeSong` · `_getPreviewSource` · `_offlineSongKeys` · `_navSkipFilter` · `_playableIndex` · `_haltPlayback` · `_noPlayableSong` · `_songToPreviewItem` · `getUpcomingSongsPreview` · `getPreviousSongsPreview` · `_playPreviewItem` · `_fillTransportPreview` · `showTransportPreview` · `refreshTransportPreview` · `hideTransportPreview` · `_scheduleTransportPreviewHide` · `setupTransportHoverPreviews` · `restartCurrentSong` · `temporarilySkipSong` · `isSongTemporarilySkipped` · `playLocalAudio` · `updatePlayerUI` · `_customArt` · `_syncBarCover` · `_nextSongLabel` · `watchInstallPrompt` · `syncInstallButton` · `installApp` · `requestPersistentStorage` · `setupMediaSession` · `syncMediaSession` · `formatTime` · `formatDuration` · `onPlayerReady` · `onPlayerError` · `onPlayerStateChange` · `watchToolbarWidths` · `updateNowPlayingView` · `initializeCurrentSongSection` · `updateCurrentSongDisplay` · `showCurrentSongSection` · `hideCurrentSongSection` · `renderAdditionalDetails` · `_scheduleExplorerFit` · `_fitExplorer` · `_setupExplorerFit` · `_newestSongs` · `_refreshRecentlyAdded` · `createDetailsSection` · `refreshSpecificSection` · `toggleAdditionalDetails` · `getRandomItems` · `getTimeAgorecentlyplayedmodel` · `stopPlaybackTrackingIntervals` · `fillStageWords` · `measureStageCards` · `findStageLine` · `applyStageLine` · `layoutStageVerse` · `layoutStageFlow` · `layoutStageStanza` · `frameStageCards` · `autoFetchTranscript` · `populateTranscriptLangDropdown` · `addTimestampsToPlainText` · `formatSupadataTranscriptForConversion` · `toggleVideoFullscreen` · `showVideoFullscreen` · `hideVideoFullscreen` · `showVideoHint` · `hideVideoHint` · `addStopBlock` · `_replayCurrentSong` · `normalizeEmbedUrl` · `openWebEmbed` · `closeWebEmbed` · `changeFavicon` · `startTitleMonitor` · `stopTitleMonitor` · `updatePageTitle` · `setSpecificTimeTimer` · `setAppTimer` · `stopMusic` · `closeApp` · `clearAppTimer` · `updateTimerCountdown` · `setupTimerEventListeners` · `setupLayoutEventListeners` · `setControlsLayout` · `copyToClipboardWithFallback` · `parseSongLine` · `getGlassPresets` · `getBackgroundGradients` · `renderBlurredBackground` · `readCssColor` · `sampleImageColors` · `getAlbumArtSong` · `paintAlbumArt` · `renderAlbumArt` · `showAlbumArt` · `observeRootStyle` · `scheduleGlassLegibility` · `refreshGlassLegibility` · `relativeLuminance` · `contrastRatio` · `renderBackgroundGradients` · `renderBackgroundPreview` · `handleAlbumArtToggle` · `handleGlassPresetClick` · `handleBackgroundFitChange` · `handleBackgroundGradientClick` · `handleBackgroundFileChange` · `handleBackgroundRemove` · `applyCustomColors` · `updateColorPickerByKey` · `updateColorPickerValues` · `updateFaviconColor` · `lightenDarkColor` · `hexToRgba` · `resizeCanvas` · `pickVibrantColor` · `rgbToHsl` · `hslToRgb` · `getBatterySaverDefaults` · `getBatteryLevelFeatures` · `batteryActive` · `initBatterySaver` · `buildSaverOption` · `toggleBatterySaver` · `setBatteryLevel` · `setBatteryFeature` · `applyBatterySaver` · `syncBatteryFocus` · `getBatteryLevelName` · `estimateBatteryDraw` · `estimateBatteryGain` · `renderBatterySaverControls` · `getDataSaverDefaults` · `getDataSaverLevelFeatures` · `dataSaverActive` · `initDataSaver` · `applyDataSaver` · `stopStreaming` · `showStreamingBlocked` · `syncDataSaverWorker` · `getDataSaverLevelName` · `renderDataSaverControls` · `initOfflineFolder` · `renderOfflineFolder` · `forgetOfflineFolder` · `offlineFolderAllowed` · `checkOfflineFolder` · `listOfflineFiles` · `offlineMatchKey` · `matchOfflineFiles` · `pickMusicFolder` · `openFolderLinker` · `buildFolderLinker` · `cleanFileTitle` · `setFolderLinkerTicks` · `setFolderLinkerBusy` · `pairFolderFile` · `unpairFolderFile` · `runFolderMatching` · `renderFolderLinker` · `renderFolderLinkerSummary` · `renderFolderLinkerLists` · `buildFolderLinkerRow` · `renderFolderLinkerPicker` · `healOfflineLink` · `waitForFilePermission` · `skipStreamedSong` · `cacheEverything` · `restartMiniplayerTimer` · `toggleMiniplayer` · `openMiniplayer` · `closeMiniplayer` · `handleMiniplayerClosed` · `buildMiniplayerDOM` · `updateMiniplayerUI` · `openFindSongs` · `closeFindSongs` · `initMixLab` · `renderMixLab` · `mixLabSongSeed` · `mixLabMoodSeed` · `mixLabSeedLabel` · `mixLabSeedThumbHtml` · `addMixLabSeed` · `removeMixLabSeed` · `toggleMixLabMood` · `addMixLabStarter` · `renderMixLabSeeds` · `mixLabOptionHtml` · `handleMixLabInputKeydown` · `handleMixLabClick` · `mixLabKey` · `cleanMixLabTitle` · `mixLabArtistMatches` · `findMixLabSource` · `fetchMixLabSeedTracks` · `fetchMixLabOutcomes` · `rankMixLabTracks` · `buildMixLab` · `revealMixLabResults` · `mixLabBasisText` · `mixLabTitle` · `mixLabSummaryText` · `updateMixLabSummary` · `renderMixLabResults` · `_defaultToolbarLayout` · `_saveToolbarLayout` · `_toolbarItemShown` · `applyToolbarLayout` · `renderToolbarLayoutPanel` · `_setupToolbarLayout` · `_commitToolbarLayout` · `_moveToolbarItem` · `_openToolbarItem` · `appendMixLabRows` · `mixLabRowHtml` · `findMixLabTrack` · `findMixLabRow` · `updateMixLabTrack` · `prefetchMixLabResolutions` · `resolveMixLabTrack` · `hideMixLabTrack` · `mixLabTrackSong` · `isMixLabActive` · `toggleMixLabPlayback` · `playMixLabTrack` · `playMixLab` · `playMixLabSong` · `prepareMixLabAhead` · `syncMixLabPlayback` · `paintMixLabRow` · `displayRandomRecommendations` · `getTimeAgo` · `refreshRandomRecommendations` · `getReplaceTargetSong` · `startSongVideoReplacement` · `cancelSongVideoReplacement` · `_buildKeyIndex` · `_keyStep` · `_isTyping` · `_onShortcutKey` · `_clearKeySequence` · `toggleMute` · `getKeyDisplayName` · `formatKeyStep` · `withCloseKey` · `_pruneOldDays` · `recordSongPlayStat` · `_applyPlayStat` · `_trackPlayStat` · `get30DayCount` · `_formatPlayCount` · `filterListeningStatisticsSongResults` · `_songThumbHtml` · `_buildFullListHtml` · `_accumulate30DaySecond` · `_flush30DayTime` · `formatSecondsAsHM` · `updateListeningTimeDisplay` · `stopListeningTimeTracking` · `startListeningTimeTracking` · `toggleTopicKeyword` · `initializeVisibilityTracking` · `syncUIWithCurrentState` · `samplePlayTemporarySong` · `updateTemporarySongDetails` · `updateTemporarySongUrlDisplay` · `initializeTemporarySongPlayer` · `playTemporarySong` · `_setupUpdateCheck` · `showUpdatePrompt` · `_applyUpdate` · `disconnectObservers` · `removeDynamicEventListeners` · `fetch` · `initializeMusicPlayer`

---

## `this.elements` keys that differ from their DOM id (8)

The rest match their id exactly.

| `this.elements` key | `getElementById` |
|---|---|
| `songNameInput` | `songName` |
| `songAuthorInput` | `songAuthor` |
| `songUrlInput` | `songUrl` |
| `closeLibraryModalBtn` | `closeLibraryModal` |
| `progressBar` | `musicProgressBar` |
| `listeningTimeDisplay` | `listeningTime` |
| `lyricsPane` | `lyrics` |
| `closeImportModalBtn` | `closeImportModal` |

---

## Dialogs in `public/index.html` (12)

| id | line | classes |
|---|---|---|
| `discordRpcModal` | 316 | `modal discord-rpc-modal-overlay ui-overlay` |
| `libraryModificationModal` | 453 | `modal ui-overlay` |
| `importModal` | 491 | `modal ui-overlay` |
| `timerModal` | 537 | `modal ui-overlay` |
| `changelogModal` | 667 | `changelog-modal ui-overlay` |
| `subtitlesImportModal` | 676 | `subtitles-import-modal-overlay ui-overlay` |
| `settingsModal` | 745 | `settings-modal ui-overlay` |
| `recentlyPlayedModal` | 1248 | `recently-played-modal-bg ui-overlay` |
| `lyricsModal` | 1263 | `lyrics-maker-modal hidden ui-overlay` |
| `downloadModal` | 1414 | `dl-overlay ui-overlay` |
| `shazamModal` | 1506 | `sz-overlay ui-overlay` |
| `statsModal` | 1557 | `ls-overlay ui-overlay` |

---

## Other scripts

### `public/lite.js` (29 members)

`start` 34 · `openDatabase` 51 · `readAll` 63 · `readSetting` 73 · `applyTheme` 83 · `collectPlaylists` 98 · `bind` 116 · `showTab` 186 · `normalize` 195 · `renderLibrary` 198 · `songRow` 209 · `renderPlaylists` 230 · `playPlaylist` 253 · `playAt` 260 · `readFile` 295 · `togglePlay` 306 · `step` 318 · `previous` 324 · `renderNowPlaying` 331 · `setStatus` 349 · `markCurrent` 352 · `syncPlaying` 355 · `syncTime` 364 · `formatTime` 374 · `renderLyrics` 378 · `highlightLyric` 412 · `emptyMessage` 431 · `el` 434 · `icon` 444

### `public/karaoke-player.js` (40 members)

`initElements` 21 · `setupEventListeners` 47 · `initializeDatabase` 75 · `openDatabase` 85 · `initializeTheme` 110 · `loadCustomTheme` 135 · `applyCustomColors` 202 · `hexToRgba` 219 · `loadKaraokeData` 232 · `showError` 251 · `initYouTubePlayer` 255 · `createPlayer` 265 · `onPlayerReady` 283 · `onPlayerStateChange` 289 · `togglePlayPause` 317 · `updatePlayPauseButton` 327 · `restart` 336 · `toggleLoop` 342 · `toggleCentering` 346 · `changeSpeed` 357 · `seek` 366 · `startProgressTracking` 374 · `stopProgressTracking` 398 · `formatTime` 405 · `renderLyrics` 411 · `startLyricsTracking` 433 · `stopLyricsTracking` 452 · `updateHighlightedLyric` 459 · `enterFullscreen` 491 · `exitFullscreen` 497 · `toggleFullscreen` 502 · `renderFullscreenLyrics` 510 · `updateFullscreenLyric` 525 · `copyURL` 554 · `updateTitle` 568 · `saveToLibrary` 574 · `findSongByVideoId` 601 · `updateSongLyrics` 617 · `addNewSong` 636 · `showToast` 659

### `public/karaoke-encoder.js` (11 members)

`encode` 2 · `decode` 34 · `_encodeVarInt` 64 · `_decodeVarInt` 76 · `_toBase64URL` 86 · `_fromBase64URL` 97 · `generateURL` 108 · `getFromURL` 113 · `estimateSize` 121 · `convertToSweetescapeLyrics` 131 · `_formatTime` 137

### `public/sw.js` (0 members)

_no two-space members detected_
