import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Tag, TagColor, UserProfile } from '../types';

interface TopologyGraphProps {
  user: UserProfile;
  width: number;
  height: number;
}

export const TopologyGraph: React.FC<TopologyGraphProps> = ({ user, width, height }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    const centerX = width / 2;
    const centerY = height / 2;

    // Prepare nodes: Center user + tags
    const nodes: any[] = [
      { id: 'root', r: 50, type: 'user', img: user.avatarUrl },
      ...user.tags.map(t => ({ ...t, r: 20 + (t.weight / 5), type: 'tag' }))
    ];

    const simulation = d3.forceSimulation(nodes)
      .force("charge", d3.forceManyBody().strength(-150))
      .force("collide", d3.forceCollide().radius((d: any) => d.r + 10))
      .force("center", d3.forceCenter(centerX, centerY))
      .force("radial", d3.forceRadial(120, centerX, centerY).strength(0.8));

    // Draw Links (Connecting tags to user)
    const links = user.tags.map(t => ({ source: 'root', target: t.id }));
    
    const linkSelection = svg.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#333")
      .attr("stroke-width", 1)
      .attr("opacity", 0.5);

    // Draw Nodes
    const nodeSelection = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
      );

    // Draw Circles/Avatars
    nodeSelection.each(function(d: any) {
        const g = d3.select(this);
        
        if (d.type === 'user') {
            // User Avatar
            g.append("circle")
             .attr("r", d.r)
             .attr("fill", "#1E1E1E")
             .attr("stroke", "#00FF9D")
             .attr("stroke-width", 3);
            
            g.append("clipPath")
             .attr("id", "clip-avatar")
             .append("circle")
             .attr("r", d.r);

            g.append("image")
             .attr("href", d.img)
             .attr("x", -d.r)
             .attr("y", -d.r)
             .attr("width", d.r * 2)
             .attr("height", d.r * 2)
             .attr("clip-path", "url(#clip-avatar)");
        } else {
            // Tag Orbs
            let color = '#8E8E93'; // Default grey
            if (d.color === TagColor.GOLD) color = '#FFD700';
            if (d.color === TagColor.RED) color = '#FF453A';
            if (d.color === TagColor.BLUE) color = '#0A84FF';

            g.append("circle")
             .attr("r", d.r)
             .attr("fill", color)
             .attr("fill-opacity", 0.2)
             .attr("stroke", color)
             .attr("stroke-width", 2)
             .attr("class", "cursor-pointer hover:fill-opacity-50 transition-all");

            g.append("text")
             .text(d.label)
             .attr("text-anchor", "middle")
             .attr("dy", ".3em")
             .attr("fill", "#fff")
             .attr("font-size", "10px")
             .attr("font-weight", "bold")
             .attr("pointer-events", "none");
        }
    });

    simulation.on("tick", () => {
      linkSelection
        .attr("x1", (d: any) => (d.source as any).x)
        .attr("y1", (d: any) => (d.source as any).y)
        .attr("x2", (d: any) => (d.target as any).x)
        .attr("y2", (d: any) => (d.target as any).y);

      nodeSelection
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [user, width, height]);

  return <svg ref={svgRef} width={width} height={height} className="overflow-visible" />;
};