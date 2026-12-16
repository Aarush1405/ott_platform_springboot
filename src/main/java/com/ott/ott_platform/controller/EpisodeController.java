
package com.ott.ott_platform.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ott.ott_platform.entity.Episode;
import com.ott.ott_platform.repository.EpisodeRepository;

@RestController
@RequestMapping("/api/episodes")
@CrossOrigin
public class EpisodeController {

    @Autowired
    private EpisodeRepository episodeRepository;

    // Get all episodes of a season
    @GetMapping("/season/{seasonId}")
    public List<Episode> getEpisodesBySeason(@PathVariable Long seasonId) {

        return episodeRepository
                .findBySeason_IdOrderByEpisodeNumberAsc(seasonId);
    }

}
