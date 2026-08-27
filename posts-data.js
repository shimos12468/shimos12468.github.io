const FG = '#eef0f4', MUT = '#b7bdc7', WP = 'https://mahmoudisfloatinginspace.wordpress.com/wp-content/uploads';
const P = t => `<p style="margin:0 0 18px;font-size:16.5px;line-height:1.78;color:${MUT}">${t}</p>`;
const H = t => `<h3 style="margin:34px 0 14px;font-family:'Archivo',sans-serif;font-weight:700;font-size:22px;letter-spacing:-.01em;color:${FG}">${t}</h3>`;
const B = t => `<strong style="color:${FG};font-weight:600">${t}</strong>`;
const PRE = c => `<pre style="background:#0d0f14;border:1px solid rgba(238,240,244,.1);border-radius:14px;padding:18px 20px;overflow:auto;font-family:'IBM Plex Mono',monospace;font-size:13px;line-height:1.6;color:#c9d1dc;margin:0 0 18px;white-space:pre">${c}</pre>`;
const CODE = t => `<code style="font-family:'IBM Plex Mono',monospace;font-size:14px;background:#0d0f14;border:1px solid rgba(238,240,244,.1);border-radius:6px;padding:2px 7px;color:#ffd9a8">${t}</code>`;
const CAP = t => `<figcaption style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#8b919d;margin-top:10px;letter-spacing:.08em;text-transform:uppercase">${t}</figcaption>`;
const IMG = (s, cap, w) => `<figure style="margin:26px 0${w ? ';max-width:' + w + 'px' : ''}"><img src="${s}" loading="lazy" style="width:100%;border-radius:14px;border:1px solid rgba(238,240,244,.1);display:block">${cap ? CAP(cap) : ''}</figure>`;
const IMG2 = (a, b, cap) => `<figure style="margin:26px 0"><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><img src="${a}" loading="lazy" style="width:100%;border-radius:14px;border:1px solid rgba(238,240,244,.1);display:block;height:100%;object-fit:cover"><img src="${b}" loading="lazy" style="width:100%;border-radius:14px;border:1px solid rgba(238,240,244,.1);display:block;height:100%;object-fit:cover"></div>${cap ? CAP(cap) : ''}</figure>`;
const UL = items => `<ul style="margin:0 0 18px;padding-left:22px;color:${MUT};font-size:16.5px;line-height:1.85">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const VID = id => `<div style="position:relative;aspect-ratio:16/9;margin:28px 0"><iframe src="https://www.youtube.com/embed/${id}" allowfullscreen loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:14px;background:#0d0f14"></iframe></div>`;
const Q = t => `<blockquote style="margin:26px 0;border-left:2px solid var(--accent,#ffb057);padding:6px 0 6px 20px;font-size:19px;line-height:1.6;color:${FG};font-weight:500">${t}</blockquote>`;

export const posts = [
  {
    slug: 'custom-lighting', title: 'Custom Lighting Module in Unity', date: 'SEP 08 2025', mins: 6,
    tags: ['GRAPHICS', 'SHADERS', 'RENDERING PIPELINES'],
    cover: `${WP}/2025/09/screenshot-2025-09-08-150428.png?w=981`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/09/08/custom-lighting-module-in-unity/',
    teaser: 'Building my own lighting model — toon, pixel or PBR on one foundation, and far faster than Unity\u2019s default.',
    body:
      P(`One of the most rewarding projects I\u2019ve worked on as a developer was building my own ${B('custom lighting module')} in Unity. Not only did it help me understand what\u2019s really happening under the hood of Unity\u2019s built-in lighting model, but it also unlocked performance gains and creative flexibility. With this module, I can switch between ${B('toon shading, pixel shading, or PBR-style shading')} seamlessly \u2014 all using the same foundation.`) +
      P(`The kicker? My custom model turned out to be ${B('five times more efficient')} than Unity\u2019s default lighting, which is a huge win when optimizing for real-time rendering. In this article, I\u2019ll break down the components of the lighting model I built, step by step.`) +
      H('Core Components of a Lighting Model') +
      P(`${B('Lambert Diffuse')} \u2014 Lambert diffuse is about detecting the ${B('light direction')} relative to a surface normal. The concept is simple: surfaces facing the light are lit, surfaces facing away are dark. We\u2019re not yet considering light intensity, only direction.`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-07-095448.png?w=406`, 'Lambert diffuse', 420) +
      P(`${B('Ambient Illumination')} \u2014 Ambient lighting simulates the ${B('general light bouncing around a scene')}. In my first iteration, I sampled illumination from the skybox. The result was decent, but still far from Unity\u2019s built-in lighting, which combines ambient with several extra tricks.`) +
      IMG2(`${WP}/2025/09/screenshot-2025-09-07-095425.png?w=411`, `${WP}/2025/09/screenshot-2025-09-07-095539.png?w=413`, 'Ambient only \u2014 and adding both together') +
      H('Adding Specular Highlights') +
      P('Diffuse + ambient already makes the material feel shaded, but something\u2019s missing \u2014 ' + B('specular highlights') + '. There are two common ways to calculate them:') +
      UL([`${B('Phong')}: more accurate, but more computationally expensive.`, `${B('Blinn-Phong')}: slightly less accurate, but faster and nearly indistinguishable once the full pipeline is complete.`]) +
      IMG2(`${WP}/2025/09/screenshot-2025-09-07-124804.png?w=592`, `${WP}/2025/09/screenshot-2025-09-07-124839.png?w=634`, 'Phong vs. Blinn') +
      P(`I implemented both for testing, but ultimately stuck with ${B('Blinn-Phong')} for performance reasons.`) +
      H('Expanding the Model') +
      UL([`${B('Normal mapping')} \u2192 for surface detail.`, `${B('Base color and Ambient Occlusion (AO)')} \u2192 to add depth.`, `${B('Metalness and Reflectance')} \u2192 using Fresnel interpolation and reflection intensity.`]) +
      IMG(`${WP}/2025/09/screenshot-2025-09-07-140042.png?w=756`, 'BaseColor, normal, and AO') +
      P('To make this module production-ready, I extended it to support:') +
      UL([B('Baked GI (Global Illumination)'), B('Directional light intensity'), B('Multiple additional lights'), B('SSAO (Screen-Space Ambient Occlusion)'), B('Fog and Shadows')]) +
      P('The result was a full-featured lighting system \u2014 faster, cleaner, and customizable.') +
      IMG2(`${WP}/2025/09/screenshot-2025-09-07-141013.png?w=835`, `${WP}/2025/09/screenshot-2025-09-08-104343.png?w=506`, 'Metallic grass \u2014 and bronze') +
      H('Why Build Your Own?') +
      P('So, why go through all this work when Unity already provides a lighting model? Because:') +
      UL([`${B('Control')} \u2192 I know exactly what\u2019s happening in the shader, making debugging and optimization easier.`, `${B('Performance')} \u2192 my version runs about ${B('5\u00d7 faster')} than Unity\u2019s default.`, `${B('Flexibility')} \u2192 I can swap shading styles (toon, pixel, PBR) with minimal effort.`]) +
      IMG2(`${WP}/2025/09/screenshot-2025-09-06-183828.png`, `${WP}/2025/09/screenshot-2025-09-06-183918.png`, 'Comparison between the Unity model and this model') +
      H('Final Thoughts') +
      P('Building a custom lighting model was eye-opening. It gave me the freedom to push beyond Unity\u2019s defaults and optimize my game for both performance and visual style. The best part? Once you have the foundation, you can plug in any style \u2014 from ' + B('stylized toon shading') + ' to ' + B('cinematic realism') + ' \u2014 and it integrates seamlessly.') +
      Q('Sometimes re-inventing the wheel teaches you why the wheel works \u2014 and gives you the tools to make a better one.') +
      VID('mzME5YG6gyE')
  },
  {
    slug: 'octrees', title: 'Octrees: Organizing 3D Space for Faster Searches and Pathfinding', date: 'SEP 06 2025', mins: 5,
    tags: ['ALGORITHMS', 'OCTREE', 'PATHFINDING', 'A*'],
    cover: `${WP}/2025/09/screenshot-2025-09-05-213743.png?w=877`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/09/06/octrees-organizing-3d-space-for-faster-searches-and-pathfinding/',
    teaser: 'Recursive cubes that turn 10,000 checks into 50 \u2014 and make A* practical in 3D space.',
    body:
      P(`When working with 3D worlds, efficiency is everything. Imagine a scene with thousands of objects \u2014 checking every single one just to see which ones are nearby would be painfully slow. That\u2019s where ${B('octrees')} come in.`) +
      P(`Octrees are a ${B('spatial partitioning structure')} that divides 3D space into smaller cubes, making it much faster to search, query, and organize objects. They\u2019re widely used in ${B('collision detection, rendering optimizations, visibility culling, and even pathfinding')}.`) +
      H('How Octrees Work') +
      P(`At their core, octrees are just ${B('recursive cubes')}. You start with one big cube that contains your entire world. Then, you divide it into ${B('eight smaller cubes')} (hence the name <em>octree</em>).`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-06-114209.png?w=627`, 'Recursive subdivision') +
      P('Each object in your world is assigned to the cube it belongs to. If a cube has too many objects, you subdivide it again into eight smaller cubes. This process continues recursively until:') +
      UL([`Each cube is below a certain ${B('minimum size')}, or`, 'Each cube contains only a few objects.']) +
      IMG(`${WP}/2025/09/screenshot-2025-09-06-114459.png?w=740`, 'The resulting tree structure') +
      P(`The result is a tree structure: the ${B('root node')} represents the whole world, and its ${B('children nodes')} represent smaller regions.`) +
      H('Building the Octree') +
      P('The first step is to calculate the space that covers all world objects:') +
      PRE(`foreach (var obj in worldObjects)
{
    bounds.Encapsulate(obj.GetComponent&lt;Collider&gt;().bounds);
}
Vector3 sizeVector = Vector3.one * Mathf.Max(Mathf.Max(bounds.size.x, bounds.size.y), bounds.size.z) * 0.6f;
bounds.SetMinMax(bounds.center - sizeVector, bounds.center + sizeVector);`) +
      P('Then, we create the root node and recursively divide it:') +
      PRE(`rootNode = new OctreeNode(bounds, minNodeSize);

foreach (GameObject worldObject in worldObjects)
{
    rootNode.Divide(worldObject);
}`) +
      P(`Every node either ${B('stores objects')} (if it\u2019s small enough) or ${B('divides into 8 children')}.`) +
      H('Querying with Octrees') +
      P(`Here\u2019s the power of octrees: instead of searching all objects, you only check objects in the ${B('relevant cubes')}.`) +
      UL([`${B('Linear search')}: 10,000 checks.`, `${B('Octree search')}: maybe 50 checks.`]) +
      P('That\u2019s a massive performance boost.') +
      H('Octrees and Pathfinding') +
      P(`Octrees aren\u2019t a pathfinding algorithm by themselves, but they make ${B('pathfinding in 3D space')} much more efficient. Normally, A* runs on a grid \u2014 but in 3D, a grid can quickly explode into millions of cells. Instead, we can use ${B('octree leaves as pathfinding nodes')}.`) +
      PRE(`if (node.isLeaf &amp;&amp; node.objects.Count == 0)
{
    emptyLeaves.Add(node);
    graph.AddNode(node);
    return;
}

for (int i = 0; i &lt; node.childrenList.Length; i++)
{
    for (int j = i + 1; j &lt; node.childrenList.Length; j++)
    {
        graph.AddEdge(node.childrenList[i], node.childrenList[j]);
    }
}`) +
      P(`This way, A* searches through ${B('octree nodes')} instead of raw space, reducing the number of calculations dramatically.`) +
      H('Conclusion') +
      P('Octrees are one of the most powerful tools for working with 3D space. By recursively dividing the world into smaller cubes, they:') +
      UL(['Reduce search times dramatically', 'Organize objects spatially', 'Provide efficient structures for physics, rendering, and AI']) +
      P(`If you\u2019re building a game or simulation in 3D, learning to implement octrees will save you both ${B('time and performance costs')}.`) +
      VID('m9V2RqaTDkw')
  },
  {
    slug: 'marching-squares', title: 'Marching Squares: From Noise to Boundaries', date: 'SEP 05 2025', mins: 5,
    tags: ['ALGORITHMS', 'PROCEDURAL GENERATION'],
    cover: `${WP}/2025/09/screenshot-2025-09-05-191219.png?w=796`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/09/05/marching-squares-from-noise-to-boundaries/',
    teaser: 'A 1960s algorithm, a grid of noise, and 16 states \u2014 the classic recipe behind caves, terrain and contours.',
    body:
      P('Marching Squares is one of the classic algorithms in procedural generation. You\u2019ve probably seen it in terrain generation, cave creation, or any kind of 2D area segmentation. It\u2019s simple, powerful, and still widely used in games and simulations.') +
      H('What\u2019s the goal?') +
      P(`The goal of Marching Squares is to detect ${B('closed areas')} and automatically generate their ${B('boundaries')}. For example: black cells can represent solid terrain, white cells can represent empty space.`) +
      P('If we only had random black/white values, that would just be noise. But the algorithm\u2019s magic is in connecting those values with borders, giving us structured regions we can use for gameplay, pathfinding, or worldbuilding.') +
      H('Step 1: Generating the grid') +
      P('We start by creating a grid and filling it with values. Each value represents whether a cell is \u201csolid\u201d or \u201cempty.\u201d') +
      PRE(`rows = 1 + width / res;
cols = 1 + height / res;

feild = new float[rows, cols];
gameObjects = new Renderer[rows, cols];
lrSize = (rows * 2) * (cols * 2);
lineRenderers = new LineRenderer[lrSize];`) +
      P(`Instead of using standard 2D Perlin noise, I used ${B('3D Perlin noise')} (${CODE('PerlinNoise3D')}) to add more variation:`) +
      PRE(`feild[i, j] = PerlinNoise3D(xOff, yOff, zOff);
gameObjects[i, j].material.color = Color.Lerp(Color.black, Color.white, feild[i, j]);`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-05-201353.png?w=835`, 'Randomized areas of black and white') +
      H('Step 2: Understanding the algorithm') +
      P(`The Marching Squares algorithm dates back to the 1960s. At its core, it looks at a ${B('square cell made of 4 vertices')}. Each vertex can only be ${B('black (0)')} or ${B('white (1)')}. Since there are 4 vertices, the number of possible states is ${CODE('2^4 = 16')}. Two of those states are trivial (all black or all white), leaving ${B('14 unique cases')}. Each case defines where the boundary line(s) should be drawn within the square.`) +
      IMG(`${WP}/2025/09/rn-marching-squares-cases-1050096909.png?w=700`, 'The 16 marching squares cases') +
      H('Step 3: Defining vertices') +
      P('For each square cell, we define four vertices:') +
      PRE(`a = new Vector2(x + res * 0.5f, y);
b = new Vector2(x + res, y + res * 0.5f);
c = new Vector2(x + res * 0.5f, y + res);
d = new Vector2(x, y + res * 0.5f);`) +
      IMG(`${WP}/2025/09/e6b0899f-caa8-4ba1-ad69-5b1a4b6423ca.png?w=706`, 'Vertex layout per cell', 520) +
      H('Step 4: Getting the state') +
      P('The state is determined by combining the values of the four vertices:') +
      PRE(`public int GetState(int a, int b, int c, int d)
{
    return a * 8 + b * 4 + c * 2 + d * 1;
}`) +
      P('This gives us a number between 0\u201315, which tells us which case we\u2019re in.') +
      H('Step 5: Drawing the boundaries') +
      P('Finally, based on the state, we draw the line segments that represent the boundaries:') +
      PRE(`private void Line(Vector2 a, Vector2 b)
{
    lineRenderers[index].gameObject.SetActive(true);
    lineRenderers[index].positionCount = 2;
    lineRenderers[index].SetPosition(0, a);
    lineRenderers[index].SetPosition(1, b);
    index++;
}`) +
      P('Repeat this for every cell, and the grid transforms from noisy randomness into structured shapes and regions.') +
      H('Why is this powerful?') +
      P('Marching Squares is deceptively simple. With just a grid, some noise, and 16 possible states, you can create:') +
      UL(['Terrain for platformers or roguelikes', 'Caves and dungeons', 'Contours and outlines in simulations', 'Pathfinding masks']) +
      P(`And it scales: the same concept extends to 3D with ${B('Marching Cubes')}.`) +
      VID('Nez6-gtt_20')
  },
  {
    slug: 'avatar-customizer', title: 'Avatar Customizer', date: 'SEP 05 2025', mins: 4,
    tags: ['CHARACTER', 'SCRIPTABLE OBJECTS', 'UI'],
    cover: `${WP}/2025/09/screenshot-2025-09-05-170030.png?w=1024`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/09/05/avatar-customizer/',
    teaser: 'Replicating Core Engine\u2019s customizer: NOVA.UI, ScriptableObjects, Builder & Decorator patterns \u2014 end to end.',
    body:
      P(`One of the biggest challenges I\u2019ve faced as a game developer is connecting all the moving parts: ${B('animation, rigging, environments, databases, and scripting')}. To put my skills to the test, I decided to build a ${B('character customizer')}. Instead of starting from scratch, I picked an existing system I admired \u2014 Core Engine\u2019s customizer \u2014 and set out to replicate it as closely as possible.`) +
      IMG(`${WP}/2025/09/salek-hightech-customize-character-in-core-game-a-super-funn-metaverse-game-better-than-fortnite-t47arg0pcv4-1087x611-0m56s.png?w=1024`, 'The reference: Core Engine\u2019s customizer') +
      P(`I began with the ${B('UI layout')}, and this was the perfect opportunity to experiment with a new tool in Unity called ${B('NOVA.UI')}. It made things easier when it came to adding shadows, borders, and rounded frames, though it also introduced its own challenges. That\u2019s part of the fun for me \u2014 pushing through the harder parts to get more flexible and polished results.`) +
      P(`Once the interface was set, I moved on to the ${B('character item system')}. After researching different approaches, I found two main techniques: either rigging each new item and attaching it to the skeleton, or pre-creating avatar slots (like glasses, hats, etc.) and toggling whether they\u2019re rendered. I went with the second approach, which worked well for my needs, but both methods have their merits depending on the project.`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-05-170709.png?w=865`, 'The item slot system') +
      P(`The next challenge was ${B('storing character data')}. I decided to use ${B('ScriptableObjects')} as containers, creating a new one every time a player built an avatar. These were then saved as ${B('JSON files')}, with custom serialization logic to ensure they could be read and written properly in Unity\u2019s persistent data path.`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-05-170841.png?w=1024`, 'Data pipeline') +
      P(`With the data pipeline in place, I turned to ${B('customization logic')}. I implemented color changes through the ${B('Decorator Pattern')}, while the avatar itself was built using the ${B('Builder Pattern')}. Along the way, I discovered an important detail: to achieve clean, consistent color variations, all base color maps need to be ${B('grayscale')}.`) +
      IMG(`${WP}/2025/09/screenshot-2025-09-05-171302.png?w=1024`, 'Color variation via grayscale base maps') +
      P(`Finally, I added support for ${B('saving and loading presets')}, set up the ${B('scene lighting')}, built ${B('PC and Android controls')}, and polished the overall experience until it felt smooth and player-ready. And here is the result:`) +
      VID('EWM0LPx_Zz0')
  },
  {
    slug: 'environment-builder', title: 'Sims-Like Environment Builder', date: 'AUG 29 2025', mins: 5,
    tags: ['TOOLS', 'NAVMESH', 'GRID SYSTEMS'],
    cover: `${WP}/2025/08/mahmoud-mohamed-dynamic-environment-builder-erqytjczecs-1087x613-0m15s.png?w=1024`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/08/29/sims-like-environment-builder/',
    teaser: 'Placement validation, rotation-aware colliders, dynamic NavMesh and quadtrees \u2014 the guts of a builder tool.',
    body:
      VID('eRQyTjczecs') +
      P(`In this article, I want to share some of the ${B('key elements I tackled while creating an environment builder tool')}. This type of system touches many aspects of game development, from placement logic to optimization, and I\u2019ll walk you through the main challenges I solved.`) +
      H('1. Placement') +
      P(`Placement is at the core of any environment builder. How do you position objects, and how do you save their state? In my case, I used a raycast from the mouse (${CODE('ScreenToWorldPoint')}) to detect where the object should land. Then I compared the potential position with a ${B('table of current placements')}. By checking the size of empty grid cells against the size of the object, I could validate whether the placement was allowed.`) +
      P(`Pro tip: use a ${B('tiling map')} and always snap your object\u2019s position to the grid for cleaner placement \u2014 and make it configurable to the player, it helps a lot.`) +
      PRE('gridLayout.WorldToCell(position);') +
      P('Then we go and scan the data table and check if it can be placed:') +
      PRE(`Vector3Int start = gridLayout.WorldToCell(objectToPlace.GetStartPosition());
Vector3Int end = objectToPlace.Size;

for (int i = start.x; i &lt;= start.x + end.x; i++)
{
    for (int j = start.y; j &lt;= start.y + end.y; j++)
    {
        if (GridTable.placedObjectsPositions.ContainsKey(new Vector3Int(i, j, start.z)))
        {
            return false;
        }
    }
}
return true;`) +
      P('And if it returns true \u2014 voil\u00e0, you can place it in the grid.') +
      H('2. Rotation') +
      P(`Rotation introduces an interesting challenge. When you rotate an object by 90\u00b0, its bounding box changes \u2014 for example, from ${CODE('(2x1)')} to ${CODE('(1x2)')} \u2014 and the box collider needs to be updated as well.`) +
      PRE(`// rotate the object and flip the vertices, which makes our size right
public void Rotate()
{
    Vector3 rotation = transform.rotation.eulerAngles;
    rotation.y += 90;
    transform.DORotate(rotation, 0.1f);

    Size = new Vector3Int(Size.y, Size.x, 1);
    Vector3[] vertices = new Vector3[Vertices.Length];
    for (int i = 0; i &lt; vertices.Length; i++)
    {
        vertices[i] = Vertices[(i + 1) % Vertices.Length];
    }

    Vertices = vertices;
}`) +
      P(`To handle this, I stored the initial ${B('vertices of the collider')}, and whenever rotation occurred, I swapped the X/Y size and shifted the vertices accordingly. This kept placement checks consistent regardless of orientation.`) +
      H('3. Dynamic NavMesh Baking') +
      P(`This part turned out to be simpler than expected. By attaching a ${B('NavMeshObstacle')} component to objects, Unity automatically updates the final NavMesh mask. This way, I didn\u2019t need to recompute the entire NavMesh every time an object was placed \u2014 huge performance win.`) +
      IMG(`${WP}/2025/08/screenshot-2025-08-29-154607.png?w=747`, 'NavMesh updating around placed obstacles') +
      H('4. Data Organization &amp; Saving') +
      P(`With a dynamic system like this, clean data handling is essential. I used ${B('ScriptableObjects')} to store all item data. This made it easy to save, load, and reference items consistently across the tool.`) +
      PRE(`[CreateAssetMenu(fileName = "object database", menuName = "ObjectsSO")]
public class ObjectDatabaseSO : ScriptableObject
{
    public List&lt;ObjectData&gt; objectData;
}
[Serializable]
public class ObjectData
{
    [field: SerializeField] public string Name;
    [field: SerializeField] public int id;
    [field: SerializeField] public Vector2Int size;
    [field: SerializeField] public GameObject prefab;
}`) +
      H('5. Potential Optimization') +
      P(`Scalability is always a concern with large maps. A na\u00efve static data table quickly becomes too slow to search. To solve this, I looked into using a ${B('quadtree structure')}. By dividing the map into areas and storing objects within those areas, I could limit checks only to the relevant region. This reduces unnecessary computations and makes the system far more efficient on large-scale maps.`) +
      Q('This article is a quick skim through the tool itself. The real system is more complex, but these are the core challenges you\u2019ll face if you want to build something similar.')
  },
  {
    slug: 'raymarching', title: 'Raymarching in Unity: Camera Frustum, Sphere Tracing & Shading', date: 'AUG 29 2025', mins: 4,
    tags: ['RENDERING', 'SHADERS', 'SDF'],
    cover: `${WP}/2025/08/mahmoud-mohamed-raymarching-agl9a8obggs-1087x611-0m28s.png?w=1024`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/08/29/camera-based-raymrching/',
    teaser: 'Recreating the camera frustum and sphere-tracing signed distance fields \u2014 a custom render pass from scratch.',
    body:
      P(`Recently, I experimented with ${B('recreating the camera frustum')} in Unity and sending that data to a shader to perform ${B('sphere tracing')} (a form of raymarching). The key entry point for this was the Unity function:`) +
      PRE('private void OnRenderImage(RenderTexture src, RenderTexture dest)') +
      P(`This callback lets you access the ${B('rendered texture before it goes to the screen')}, giving full control to modify or replace the output. That\u2019s where the real magic begins.`) +
      H('Sphere Tracing (Raymarching)') +
      P(`The core of this approach is the ${B('raymarching loop')} inside the shader. For each pixel, I step along a ray until I either hit a surface (distance &lt; threshold) or exceed the maximum distance. Here\u2019s a simplified version of the shader function:`) +
      PRE(`float4 Raymarching(float3 ro, float3 rd, float depth)
{
    float4 result = float4(1, 1, 1, 1);
    const int maxIteration = 164;
    float t = 0;

    for (int i = 0; i &lt; maxIteration; i++)
    {
        if (t &gt; _maxDistance || t &gt;= depth)
        {
            result = float4(rd, 0);   // no hit: sky
            break;
        }

        float3 p = ro + rd * t;
        float d = DistanceField(p);

        if (d &lt; 0.01)                 // we did hit something
        {
            float3 normal = GetNormal(p);
            float light = dot(-_LightDir, normal);
            result = float4(_mainColor.rgb * light, 1);
            break;
        }

        t += d;
    }

    return result;
}`) +
      P('Here\u2019s what\u2019s happening:') +
      UL(['Cast a ray from the camera into the scene.', `Step forward in increments defined by the ${B('distance field')}.`, 'If the step size becomes very small, we\u2019ve hit the surface.', 'If we go too far, the ray exits with no hit.']) +
      P(`This method is ${B('efficient')} because it skips empty space quickly, instead of checking every single step.`) +
      H('Shading') +
      P(`Once a hit is detected, shading comes into play. The CPU sends the ${B('light direction')} and base color into the shader:`) +
      PRE(`// CPU
_raymarchMaterial.SetVector("_LightDir", lightDirection ? lightDirection.forward : Vector3.down);
_raymarchMaterial.SetVector("_mainColor", mainColor);`) +
      P('On the GPU, I calculate lighting by comparing the surface normal with the incoming light direction:') +
      PRE(`// GPU \u2014 shading
float3 normal = GetNormal(p);
float light = dot(-_LightDir, normal);
result = float4(_mainColor.rgb * light, 1);`) +
      P(`The result: simple but effective ${B('diffuse lighting')} for the raymarched objects.`) +
      H('Takeaway') +
      P(`By combining Unity\u2019s ${CODE('OnRenderImage')} hook with custom shaders, it\u2019s possible to implement powerful rendering techniques like ${B('raymarching and sphere tracing')}. While this example is simple, it shows how you can experiment with custom rendering pipelines and shading models inside Unity.`) +
      P('Hopefully, this gave you a clearer picture of how raymarching works under the hood \u2014 and maybe even inspired you to try it yourself.') +
      VID('lSTmiWU9XKE')
  },
  {
    slug: 'production-lessons', title: 'Building a Medium-Scope Game: Lessons in Optimization, Pipelines & Production', date: 'AUG 29 2025', mins: 8,
    tags: ['PRODUCTION', 'LIGHT BAKING', 'PIPELINES', 'VR'],
    cover: `${WP}/2025/08/screenshot-2025-08-29-113931.png?w=670`,
    wp: 'https://mahmoudisfloatinginspace.wordpress.com/2025/08/29/the-mystery-6-things-i-learned-from-making-aa-games/',
    teaser: 'Six lessons from leading a VR puzzle game \u2014 design docs, asset pipelines, baked-specular hacks and smarter saves.',
    body:
      P('When you\u2019re working on a medium-scope game, optimization isn\u2019t just about squeezing frames in Unity or Unreal \u2014 it starts much earlier, with design choices, asset pipelines, and production practices. In this article, I want to share a few lessons I learned while leading development on a VR puzzle game. These insights helped my team work more efficiently and kept the project on track despite limited resources.') +
      IMG(`${WP}/2025/08/unity05.png?w=1024`, 'The VR puzzle game') +
      H('1. Design First, Code Later') +
      P(`The most important thing I learned: ${B('design everything before you build it')}. That means writing down the story, the mechanics, and even the smallest systems before opening the engine.`) +
      P('For our VR puzzle game, I began with the story. I wrote drafts for days until I felt the narrative was strong enough to inspire puzzles. From there, the puzzles grew naturally out of the story\u2019s timeline and characters. This gave the game a strong foundation and helped testers feel the world was cohesive.') +
      P('Was it tedious? Absolutely. I ended up with more than 10 documents covering UI, VFX, puzzles, and models. But having everything documented meant we could pivot quickly without chaos. Whenever we changed an idea, the rest of the team could follow along smoothly.') +
      H('2. Building a Robust Asset Pipeline') +
      P(`A weak asset pipeline can destroy production. To avoid this, I ${B('reverse-engineered our import process')}: we took models from Blender and Substance, brought them into Unity, and documented every issue. Common problems included:`) +
      UL(['Blender-to-Unity axis mismatch', 'Scale differences (1m in Blender = 2m in Unity)', 'Smoothness inconsistencies from Substance Painter', 'Light leaks from un-applied scale or poor UV margins']) +
      P(`To fix this, I created a ${B('Unity sandbox project')} where artists could test light baking and materials before handing assets off. Later, I wrote a tutorial and built a step-by-step pipeline the team could follow. This one step saved us countless hours of rework. If you\u2019re building a team pipeline, invest in testing early \u2014 it pays off tenfold.`) +
      IMG(`${WP}/2025/08/screenshot-2025-08-29-065420.png?w=1024`, 'The sandbox testing project') +
      H('3. Fixing Vanished Normals in Light Baking') +
      P(`When we baked lighting in Unity, we ran into a strange issue: ${B('normals vanished')}. After a long dive, I realized that baked lighting doesn\u2019t include specularity, since it\u2019s camera-based.`) +
      IMG2(`${WP}/2025/08/screenshot-2025-08-29-073754.png?w=870`, `${WP}/2025/08/screenshot-2025-08-29-073807.png?w=868`, 'Baked light vs. baked light with baked specular') +
      P(`The fix was surprisingly simple: bake specular highlights separately. By attaching a shader to each light, rendering it into a reflection probe, and then cleaning up, we could \u201cfake\u201d specular at ${B('zero runtime cost')}.`) +
      PRE(`instance.renderer.sharedMaterial = new Material(GraphicsSettings.currentRenderPipeline.defaultParticleMaterial.shader);
instance.renderer.sharedMaterial.SetColor("_BaseColor", light.color * CalcBrightness());`) +
      P('Then, when we press bake \u2014 we bake the reflection probe and remove the created meshes:') +
      PRE(`string path = UnityEditor.AssetDatabase.GetAssetPath(probe.bakedTexture);
UnityEditor.Lightmapping.BakeReflectionProbe(probe, path);
// remove all created lights, cleaning up the scene
for (int i = 0; i &lt; closeLights.Count; i++)
{
    closeLights[i].Hide();
}`) +
      P('This little hack gave us a huge visual boost. Sometimes the smallest tricks make the biggest difference.') +
      H('4. Compositing and Animation Programming') +
      P(`High production value comes from ${B('compositing')} \u2014 blending VFX, animation, and logic seamlessly. With limited resources, we couldn\u2019t afford constant animator back-and-forth, so I leaned heavily on ${B('animation programming')}. Instead of keyframing everything, we used ${B('tweens and programmable events')}. This allowed us to quickly adjust timings, experiment with wall movements, or tune camera shakes directly in VR without waiting for imports.`) +
      P(`We also combined design patterns like ${B('Decorator')} and ${B('State')} to manage animation events:`) +
      PRE(`private async void AnimationComplete()
{
    SetObjectVisibility(false);
    await Mediate();
    OnAnimationComplete?.Invoke();
}

public async Task Mediate()
{
    if (MediateEvent != null)
    {
        await MediateEvent?.Invoke(this);
    }
}`) +
      P('This system let us chain animations, VFX, and camera splines dynamically \u2014 something traditional baked animations would have slowed down.') +
      H('5. Iterating on Levels') +
      P(`Just like animations, ${B('levels are never right the first time')}. The difference between our first blockouts and the final levels was night and day.`) +
      IMG2(`${WP}/2025/08/screenshot-2025-08-29-100656.png?w=1024`, `${WP}/2025/08/screenshot-2025-08-29-092432.png?w=1024`, 'Old vs. new') +
      IMG2(`${WP}/2025/08/screenshot-2025-08-29-101027.png?w=1024`, `${WP}/2025/08/screenshot-2025-08-29-101236.png?w=1024`, 'Old vs. new') +
      P('Iteration meant more than tweaking geometry \u2014 it meant constantly testing puzzles, story flow, and player feedback. I learned to listen to peers but also trust research and design instincts. Level design is personal, but the best results come when teamwork sharpens your vision.') +
      H('6. Smarter Saving Systems') +
      P(`Unity\u2019s default serialization is\u2026 limited. You can\u2019t save multiple classes in a single JSON file without workarounds. My solution was to ${B('serialize data into strings before storage')} using Newtonsoft JSON.`) +
      PRE(`public object CaptureState()
{
    ObjectInfo info = new ObjectInfo();

    info.pos = new SerializedVector3(transform.position);
    info.rot = new SerializedQuaternion(transform.rotation);

    string data = JsonConvert.SerializeObject(info);
    return data;
}

public void RestoreState(object state)
{
    ObjectInfo info = JsonConvert.DeserializeObject&lt;ObjectInfo&gt;((string)state);
    transform.position = info.pos.ToVector();
    transform.rotation = info.rot.ToQuaternion();
}`) +
      P('This trick allowed us to store complex nested objects without Unity complaining.') +
      H('Key Takeaways') +
      UL([`${B('Design before you build')} \u2014 documents are your best tool.`, `${B('Test your asset pipeline')} early to avoid endless fixes later.`, `${B('Small hacks can deliver huge optimization wins.')}`, `${B('Animation programming gives flexibility')} when resources are tight.`, `${B('Iterate, iterate, iterate')} \u2014 good design comes from refinement.`]) +
      P('Working on a medium-scope game taught me that optimization isn\u2019t just code-deep. It\u2019s in the planning, the tools, the pipelines, and the way you structure collaboration. With the right systems, you can squeeze the most out of every resource \u2014 and keep your project under control.')
  }
];
