# 第一章 流体流动

## 1.1 流体静力学

### 压力表示方法
流体的压力可以用绝对压力、表压或真空度来表示。

<ReciteCard>

**绝对压力 = 表压 + 大气压**

**绝对压力 = 大气压 - 真空度**

</ReciteCard>

### 流体静力学基本方程
对于静止流体，压力随深度变化的关系为：

<ReciteCard>

$$
P = P_0 + \rho g h
$$

其中：
- $P$：深度 $h$ 处的压力
- $P_0$：表面压力
- $\rho$：流体密度
- $g$：重力加速度
- $h$：深度

</ReciteCard>

### U型管压差计
用于测量两点间压力差的常用装置：

<ReciteCard>

$$
\Delta P = (\rho_m - \rho) g R
$$

式中：
- $\rho_m$：指示液密度
- $\rho$：被测流体密度
- $R$：U型管读数差

</ReciteCard>

---

## 1.2 流体动力学

### 连续性方程
对于不可压缩流体，质量守恒定律的表达式：

<ReciteCard>

$$
u_1 A_1 = u_2 A_2 = V_s
$$

即流速与截面积成反比。

</ReciteCard>

### 伯努利方程
在恒定流动中，理想流体且不可压缩时的机械能守恒方程：

<ReciteCard>

$$
gz_1 + \frac{p_1}{\rho} + \frac{u_1^2}{2} = gz_2 + \frac{p_2}{\rho} + \frac{u_2^2}{2} + W_e - \sum h_f
$$

或写成压头形式：
$$
z_1 + \frac{p_1}{\rho g} + \frac{u_1^2}{2g} = z_2 + \frac{p_2}{\rho g} + \frac{u_2^2}{2g} + H_e - H_f
$$

各项物理意义：
- $z$：位压头（位置高度）
- $\frac{p}{\rho g}$：静压头（压力高度）
- $\frac{u^2}{2g}$：动压头（速度高度）
- $H_e$：外加压头
- $H_f$：压头损失

</ReciteCard>

### 雷诺数与流态
判断流体流动状态的准则：

<ReciteCard>

$$
Re = \frac{\rho u d}{\mu} = \frac{u d}{\nu}
$$

- $Re < 2000$：层流
- $2000 < Re < 4000$：过渡区
- $Re > 4000$：湍流

</ReciteCard>

---

## 1.3 流体阻力

### 沿程阻力计算
达西-魏斯巴赫公式：

<ReciteCard>

$$
h_f = \lambda \frac{L}{d} \frac{u^2}{2g}
$$

或写成压降形式：
$$
\Delta p_f = \lambda \frac{L}{d} \frac{\rho u^2}{2}
$$

式中 $\lambda$ 为沿程阻力系数，与 $Re$ 和管壁粗糙度有关。

</ReciteCard>

### 摩擦系数 $\lambda$ 的计算

**层流区** ($Re < 2000$)：

<ReciteCard>

$$
\lambda = \frac{64}{Re}
$$

</ReciteCard>

**湍流区**：使用经验公式或查莫迪图

<ReciteCard>

布拉修斯公式（$Re = 3×10^3 ～ 1×10^5$）：
$$
\lambda = \frac{0.3164}{Re^{0.25}}
$$

</ReciteCard>

### 局部阻力计算

<ReciteCard>

**局部阻力系数法**：
$$
h_f = \zeta \frac{u^2}{2g}
$$

**当量长度法**：
$$
h_f = \lambda \frac{L_e}{d} \frac{u^2}{2g}
$$

式中：
- $\zeta$：局部阻力系数
- $L_e$：当量长度

</ReciteCard>

---

## 1.4 管路计算

### 简单管路
对于等径管路，柏努利方程可简化为：

<ReciteCard>

$$
\frac{\Delta p}{\rho g} = H_f = \left(\lambda \frac{L}{d} + \sum \zeta\right) \frac{u^2}{2g}
$$

或：
$$
V_s = C_0 A_0 \sqrt{\frac{2 \Delta p}{\rho}}
$$

</ReciteCard>

### 并联管路

<ReciteCard>

**特点**：
- 总流量等于各支管流量之和：$V_s = V_{s1} + V_{s2} + V_{s3}$
- 各支管能量损失相等：$h_{f1} = h_{f2} = h_{f3}$

**流量分配**：
$$
\frac{V_{s1}}{V_{s2}} = \sqrt{\frac{d_1^5}{\lambda_1 L_1}} / \sqrt{\frac{d_2^5}{\lambda_2 L_2}}
$$

</ReciteCard>

### 分支管路

<ReciteCard>

**特点**：
- 各支管流量满足连续性方程
- 交点处（节点）总压头为定值
- 从同一节点出发的各支管，终点压头可能不同

</ReciteCard>

---

## 1.5 流量测量

### 孔板流量计

<ReciteCard>

**流量公式**：
$$
V_s = C_0 A_0 \sqrt{\frac{2 R (\rho_m - \rho) g}{\rho}}
$$

式中：
- $C_0$：孔流系数（约0.6～0.7）
- $A_0$：孔口截面积
- $R$：U型管压差计读数
- $\rho_m$：指示液密度

**特点**：结构简单，但能量损失大

</ReciteCard>

### 文丘里流量计

<ReciteCard>

**流量公式**：
$$
V_s = C_V A_2 \sqrt{\frac{2 R (\rho_m - \rho) g}{\rho}}
$$

式中：
- $C_V$：流量系数（约0.98～0.99）
- $A_2$：喉管截面积

**特点**：能量损失小，但结构复杂、造价高

</ReciteCard>

### 转子流量计

<ReciteCard>

**流量公式**：
$$
V_s = C_R A_R \sqrt{\frac{2 V_f (\rho_f - \rho) g}{\rho A_f}}
$$

式中：
- $C_R$：转子流量系数
- $A_R$：环隙截面积
- $V_f$：转子体积
- $\rho_f$：转子密度
- $A_f$：转子最大截面积

**特点**：恒压差、变截面，读数方便

**刻度换算**（对不同流体）：
$$
\frac{V_{s2}}{V_{s1}} = \sqrt{\frac{\rho_1 (\rho_f - \rho_2)}{\rho_2 (\rho_f - \rho_1)}}
$$

</ReciteCard>

---

## 1.6 重要概念总结

<ReciteCard>

**层流与湍流的本质区别**：
- 层流：流体分层流动，质点运动轨迹平行，无径向脉动
- 湍流：质点存在不规则的径向脉动，有涡流产生

**边界层概念**：
- 壁面附近存在速度梯度的流体薄层
- 边界层分离会导致形体阻力增大

**牛顿黏性定律**：
$$
\tau = \mu \frac{du}{dy}
$$

式中 $\tau$ 为剪应力，$\mu$ 为动力黏度

</ReciteCard>
